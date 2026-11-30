using System.Buffers.Binary;
using Locadora.Application.Modulos.Fotos;
using Locadora.Domain.Modulos.Fotos;
using Locadora.Infrastructure.Modulos.Fotos;
using SkiaSharp;

namespace Locadora.IntegrationTests.Modulos.Fotos;

[TestClass]
public sealed class ProcessamentoImagemTests
{
    private static async Task<ImagemSaneada> Processar(byte[] bytes, string mime = "image/png")
    {
        using var arquivo = new MemoryStream(bytes);
        return await new ProcessadorImagemSkia().ProcessarAsync(arquivo, mime, CancellationToken.None);
    }

    private static async Task Rejeita(byte[] bytes, FalhaProcessamentoImagem falha, string mime = "image/png")
    {
        var erro = await Assert.ThrowsExactlyAsync<ProcessamentoImagemException>(() => Processar(bytes, mime));
        Assert.AreEqual(falha, erro.Falha);
    }

    internal static byte[] Imagem(int largura = 32, int altura = 24, bool jpeg = false)
    {
        using var bitmap = new SKBitmap(largura, altura);
        bitmap.Erase(SKColors.Transparent);
        using (var canvas = new SKCanvas(bitmap))
        using (var tinta = new SKPaint { Color = SKColors.Red })
            canvas.DrawRect(0, 0, largura / 2, altura, tinta);
        using var imagem = SKImage.FromBitmap(bitmap);
        using var dados = imagem.Encode(jpeg ? SKEncodedImageFormat.Jpeg : SKEncodedImageFormat.Png, 90);
        return dados.ToArray();
    }

    [TestMethod]
    public async Task PngPreservaTransparenciaESemMetadadosOuNomeOriginal()
    {
        var bytes = InserirChunk(Imagem(), "tEXt", "Autor\0SINTETICO-EXIF-NOME"u8.ToArray());
        var resultado = await Processar(bytes);
        Assert.AreEqual("image/png", resultado.Mime);
        Assert.AreEqual(32, resultado.Largura);
        Assert.IsTrue(resultado.Bytes.Length <= FotoObjeto.MaximoBytes);
        Assert.IsFalse(System.Text.Encoding.Latin1.GetString(resultado.Bytes).Contains("SINTETICO-EXIF-NOME", StringComparison.Ordinal));
        using var codec = SKCodec.Create(new MemoryStream(resultado.Bytes));
        using var bitmap = new SKBitmap(codec.Info);
        Assert.AreEqual(SKCodecResult.Success, codec.GetPixels(bitmap.Info, bitmap.GetPixels()));
        Assert.AreEqual((byte)0, bitmap.GetPixel(31, 0).Alpha);
        Assert.AreEqual(SKColors.Red, bitmap.GetPixel(0, 0));
    }

    [TestMethod]
    public async Task JpegAplicaTodasOrientacoesERemoveExif()
    {
        for (ushort orientacao = 1; orientacao <= 8; orientacao++)
        {
            var jpeg = Imagem(32, 16, jpeg: true);
            byte[] exif = [69, 120, 105, 102, 0, 0, 73, 73, 42, 0, 8, 0, 0, 0, 1, 0,
                18, 1, 3, 0, 1, 0, 0, 0, (byte)orientacao, 0, 0, 0, 0, 0, 0, 0];
            byte[] entrada = [255, 216, 255, 225, 0, (byte)(exif.Length + 2), .. exif, .. jpeg[2..]];
            var resultado = await Processar(entrada, "image/jpeg");
            Assert.AreEqual(orientacao >= 5 ? 16 : 32, resultado.Largura);
            Assert.AreEqual(orientacao >= 5 ? 32 : 16, resultado.Altura);
            Assert.IsFalse(System.Text.Encoding.Latin1.GetString(resultado.Bytes).Contains("Exif", StringComparison.Ordinal));
            using var codec = SKCodec.Create(new MemoryStream(resultado.Bytes));
            Assert.AreEqual(SKEncodedOrigin.TopLeft, codec.EncodedOrigin);
            using var bitmap = new SKBitmap(codec.Info);
            Assert.AreEqual(SKCodecResult.Success, codec.GetPixels(bitmap.Info, bitmap.GetPixels()));
            var vermelhoNoTopoEsquerdo = orientacao is 1 or 4 or 5 or 6;
            Assert.AreEqual(vermelhoNoTopoEsquerdo, bitmap.GetPixel(1, 1).Red > 180, $"orientação {orientacao}");
        }
    }

    [TestMethod]
    public async Task RejeitaVazioFormatoMimeCorrompidoTruncadoAnimacaoECRC()
    {
        var png = Imagem();
        await Rejeita([], FalhaProcessamentoImagem.Invalida);
        await Rejeita("GIF89a"u8.ToArray(), FalhaProcessamentoImagem.Formato);
        await Rejeita(png, FalhaProcessamentoImagem.Formato, "image/jpeg");
        await Rejeita(png, FalhaProcessamentoImagem.Formato, "application/octet-stream");
        await Rejeita(png[..^1], FalhaProcessamentoImagem.Invalida);
        await Rejeita([.. png, 0], FalhaProcessamentoImagem.Invalida);
        var corrompida = png.ToArray(); corrompida[30] ^= 1;
        await Rejeita(corrompida, FalhaProcessamentoImagem.Invalida);
        foreach (var tipo in new[] { "acTL", "fcTL", "fdAT" })
            await Rejeita(InserirChunk(png, tipo, new byte[8]), FalhaProcessamentoImagem.Invalida);
        var jpeg = Imagem(jpeg: true);
        await Rejeita(jpeg[..^2], FalhaProcessamentoImagem.Invalida, "image/jpeg");
        await Rejeita([.. jpeg, 0], FalhaProcessamentoImagem.Invalida, "image/jpeg");
        await Rejeita([255, 216, 255, 217], FalhaProcessamentoImagem.Invalida, "image/jpeg");
        // PNG estrutural/CRC válido, mas fluxo comprimido inválido deve falhar no decoder.
        var idat = Enumerable.Range(8, png.Length - 12).First(i => png.AsSpan(i, 4).SequenceEqual("IDAT"u8));
        var tamanho = BinaryPrimitives.ReadInt32BigEndian(png.AsSpan(idat - 4));
        var semPixels = png.ToArray();
        semPixels.AsSpan(idat + 4, tamanho).Clear();
        GravarCrc(semPixels.AsSpan(idat, tamanho + 4), semPixels.AsSpan(idat + tamanho + 4, 4));
        await Rejeita(semPixels, FalhaProcessamentoImagem.Invalida);
    }

    [TestMethod]
    public async Task JpegHistoricoSemScanAceitoPeloSkiaEhCaracterizadoEReencodificado()
    {
        var jpeg = Imagem(jpeg: true);
        var sos = Enumerable.Range(2, jpeg.Length - 3).First(i => jpeg[i] == 255 && jpeg[i + 1] == 218);
        var inicioScan = sos + 2 + BinaryPrimitives.ReadUInt16BigEndian(jpeg.AsSpan(sos + 2));
        byte[] historico = [.. jpeg[..inicioScan], 255, 217];
        using (var codec = SKCodec.Create(new MemoryStream(historico)))
        using (var bitmap = new SKBitmap(codec.Info))
            Assert.AreEqual(SKCodecResult.Success, codec.GetPixels(bitmap.Info, bitmap.GetPixels()),
                "Caracterização Skia 4.157.0, não garantia de integridade JPEG.");
        var resultado = await Processar(historico, "image/jpeg");
        Assert.IsFalse(resultado.Bytes.SequenceEqual(historico));
        Assert.IsTrue(resultado.Bytes.Length <= FotoObjeto.MaximoBytes);
        using var saida = SKCodec.Create(new MemoryStream(resultado.Bytes));
        using var pixels = new SKBitmap(saida.Info);
        Assert.AreEqual(SKCodecResult.Success, saida.GetPixels(pixels.Info, pixels.GetPixels()));
        Assert.AreEqual("image/jpeg", resultado.Mime);
        Assert.AreEqual(32, resultado.Largura);
    }

    [TestMethod]
    public async Task DimensoesSaoLimitadasAntesDeAlocarETetoDeEntradaEhIndependente()
    {
        foreach (var (largura, altura) in new[] { (4001, 4000), (0, 1), (int.MaxValue, int.MaxValue) })
        {
            var png = Imagem();
            BinaryPrimitives.WriteInt32BigEndian(png.AsSpan(16), largura);
            BinaryPrimitives.WriteInt32BigEndian(png.AsSpan(20), altura);
            GravarCrc(png.AsSpan(12, 17), png.AsSpan(29, 4));
            await Rejeita(png, FalhaProcessamentoImagem.Invalida);
        }
        // JPEG: dimensões do cabeçalho são verificadas antes dos buffers de pixels.
        var jpeg = Imagem(jpeg: true);
        var sof = Enumerable.Range(2, jpeg.Length - 9).First(i => jpeg[i] == 255 && jpeg[i + 1] == 192);
        BinaryPrimitives.WriteUInt16BigEndian(jpeg.AsSpan(sof + 5), 4001);
        BinaryPrimitives.WriteUInt16BigEndian(jpeg.AsSpan(sof + 7), 4000);
        await Rejeita(jpeg, FalhaProcessamentoImagem.Invalida, "image/jpeg");
        await Rejeita(new byte[FotoObjeto.MaximoBytes + 1], FalhaProcessamentoImagem.Excesso);
        var aceita = await Processar(Imagem(4000, 4000));
        Assert.AreEqual(4000, aceita.Largura);
        Assert.AreEqual(4000, aceita.Altura);
        var pequena = Imagem();
        var metadados = new byte[FotoObjeto.MaximoBytes - pequena.Length - 12];
        Array.Fill(metadados, (byte)'x');
        metadados[0] = (byte)'A'; metadados[1] = 0;
        var noLimite = InserirChunk(pequena, "tEXt", metadados);
        Assert.AreEqual(FotoObjeto.MaximoBytes, noLimite.Length);
        Assert.AreEqual(32, (await Processar(noLimite)).Largura);
    }

    [TestMethod]
    public async Task ReencodeQueUltrapassaCincoMiBNaoEhRedimensionadoOuAtivado()
    {
        var png = PngIndexado(4000, 4000);
        Assert.IsTrue(png.Length <= FotoObjeto.MaximoBytes);
        await Rejeita(png, FalhaProcessamentoImagem.Excesso);
    }

    [TestMethod]
    public async Task CancelamentoAntesDoDecodeNaoProduzResultado()
    {
        using var cancelar = new CancellationTokenSource();
        cancelar.Cancel();
        await Assert.ThrowsAsync<OperationCanceledException>(() =>
            Task.FromResult(SanitizadorImagem.Sanear(Imagem(), "image/png", cancelar.Token)));
    }

    private static byte[] InserirChunk(byte[] png, string tipo, byte[] dados) =>
        [.. png[..33], .. Chunk(tipo, dados), .. png[33..]];

    private static byte[] Chunk(string tipo, byte[] dados)
    {
        var chunk = new byte[dados.Length + 12];
        BinaryPrimitives.WriteInt32BigEndian(chunk, dados.Length);
        System.Text.Encoding.ASCII.GetBytes(tipo).CopyTo(chunk, 4);
        dados.CopyTo(chunk, 8);
        GravarCrc(chunk.AsSpan(4, dados.Length + 4), chunk.AsSpan(dados.Length + 8));
        return chunk;
    }

    private static void GravarCrc(ReadOnlySpan<byte> dados, Span<byte> destino)
    {
        uint crc = uint.MaxValue;
        foreach (var b in dados)
        {
            crc ^= b;
            for (var i = 0; i < 8; i++) crc = (crc >> 1) ^ ((crc & 1) == 1 ? 0xedb88320u : 0);
        }
        BinaryPrimitives.WriteUInt32BigEndian(destino, ~crc);
    }

    private static byte[] PngIndexado(int largura, int altura)
    {
        var ihdr = new byte[13];
        BinaryPrimitives.WriteInt32BigEndian(ihdr, largura);
        BinaryPrimitives.WriteInt32BigEndian(ihdr.AsSpan(4), altura);
        ihdr[8] = 8; ihdr[9] = 3;
        var paleta = new byte[256 * 3];
        new Random(61).NextBytes(paleta);
        using var compactado = new MemoryStream();
        using (var zlib = new System.IO.Compression.ZLibStream(compactado, System.IO.Compression.CompressionLevel.SmallestSize, true))
        {
            var linha = new byte[largura + 1];
            var random = new Random(19);
            for (var y = 0; y < altura; y++)
            {
                for (var x = 1; x <= largura; x++) linha[x] = (byte)random.Next(4);
                zlib.Write(linha);
            }
        }
        return [137, 80, 78, 71, 13, 10, 26, 10, .. Chunk("IHDR", ihdr), .. Chunk("PLTE", paleta),
            .. Chunk("IDAT", compactado.ToArray()), .. Chunk("IEND", [])];
    }
}

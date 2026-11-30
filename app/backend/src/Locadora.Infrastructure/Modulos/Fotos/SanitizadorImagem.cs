using System.Buffers.Binary;
using Locadora.Application.Modulos.Fotos;
using Locadora.Domain.Modulos.Fotos;
using SkiaSharp;

namespace Locadora.Infrastructure.Modulos.Fotos;

internal static class SanitizadorImagem
{
    public static ImagemSaneada Sanear(byte[] bytes, string mime, CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        if (bytes.Length == 0) Rejeitar();
        if (bytes.Length > FotoObjeto.MaximoBytes) Rejeitar(FalhaProcessamentoImagem.Excesso);
        var png = bytes.Length >= 8 && bytes.AsSpan(0, 8).SequenceEqual(new byte[] { 137, 80, 78, 71, 13, 10, 26, 10 });
        var jpeg = bytes.Length >= 3 && bytes[0] == 255 && bytes[1] == 216 && bytes[2] == 255;
        if ((!png && !jpeg) || mime != (png ? "image/png" : "image/jpeg"))
            Rejeitar(FalhaProcessamentoImagem.Formato);
        if (png) ValidarPng(bytes, token);
        // Verificação básica, não parser integral/validação estrita da integridade JPEG.
        else if (bytes.Length < 4 || bytes[^2] != 255 || bytes[^1] != 217) Rejeitar();
        using var dados = SKData.CreateCopy(bytes);
        using var codec = SKCodec.Create(dados);
        if (codec is null || codec.FrameCount > 1
            || codec.EncodedFormat != (png ? SKEncodedImageFormat.Png : SKEncodedImageFormat.Jpeg))
            Rejeitar();
        var largura = codec!.Info.Width;
        var altura = codec.Info.Height;
        ValidarDimensoes(largura, altura);
        token.ThrowIfCancellationRequested();
        using var srgb = SKColorSpace.CreateSrgb();
        var info = new SKImageInfo(largura, altura, SKColorType.Rgba8888, SKAlphaType.Premul, srgb);
        using var origem = new SKBitmap(info);
        if (origem.GetPixels() == IntPtr.Zero) Rejeitar(FalhaProcessamentoImagem.Indisponivel);
        var resultadoDecode = codec.GetPixels(info, origem.GetPixels());
        token.ThrowIfCancellationRequested();
        if (resultadoDecode != SKCodecResult.Success) Rejeitar();
        var orientacao = codec.EncodedOrigin;
        var trocaEixos = orientacao is >= SKEncodedOrigin.LeftTop and <= SKEncodedOrigin.LeftBottom;
        var saidaInfo = new SKImageInfo(trocaEixos ? altura : largura, trocaEixos ? largura : altura,
            SKColorType.Rgba8888, SKAlphaType.Premul, srgb);
        using var destino = new SKBitmap(saidaInfo);
        if (destino.GetPixels() == IntPtr.Zero) Rejeitar(FalhaProcessamentoImagem.Indisponivel);
        using (var canvas = new SKCanvas(destino))
        {
            canvas.Clear(SKColors.Transparent);
            // Coordenadas contínuas de borda, preservando as oito orientações EXIF.
            var matriz = orientacao switch
            {
                SKEncodedOrigin.TopRight => new SKMatrix(-1, 0, largura, 0, 1, 0, 0, 0, 1),
                SKEncodedOrigin.BottomRight => new SKMatrix(-1, 0, largura, 0, -1, altura, 0, 0, 1),
                SKEncodedOrigin.BottomLeft => new SKMatrix(1, 0, 0, 0, -1, altura, 0, 0, 1),
                SKEncodedOrigin.LeftTop => new SKMatrix(0, 1, 0, 1, 0, 0, 0, 0, 1),
                SKEncodedOrigin.RightTop => new SKMatrix(0, -1, altura, 1, 0, 0, 0, 0, 1),
                SKEncodedOrigin.RightBottom => new SKMatrix(0, -1, altura, -1, 0, largura, 0, 0, 1),
                SKEncodedOrigin.LeftBottom => new SKMatrix(0, 1, 0, -1, 0, largura, 0, 0, 1),
                _ => SKMatrix.Identity
            };
            canvas.SetMatrix(matriz);
            canvas.DrawBitmap(origem, 0, 0, new SKSamplingOptions(SKFilterMode.Nearest));
            canvas.Flush();
        }
        token.ThrowIfCancellationRequested();
        using var imagem = SKImage.FromBitmap(destino);
        using var codificada = imagem.Encode(png ? SKEncodedImageFormat.Png : SKEncodedImageFormat.Jpeg, 90);
        token.ThrowIfCancellationRequested();
        if (codificada is null || codificada.Size == 0) Rejeitar();
        if (codificada!.Size > FotoObjeto.MaximoBytes) Rejeitar(FalhaProcessamentoImagem.Excesso);
        return new(codificada.ToArray(), mime, saidaInfo.Width, saidaInfo.Height);
    }

    private static void ValidarDimensoes(int largura, int altura)
    {
        if (largura <= 0 || altura <= 0 || (long)largura * altura > FotoObjeto.MaximoPixels) Rejeitar();
    }

    private static void ValidarPng(ReadOnlySpan<byte> bytes, CancellationToken token)
    {
        var posicao = 8;
        var cabecalho = false;
        var dados = false;
        var encerrouDados = false;
        while (posicao < bytes.Length)
        {
            token.ThrowIfCancellationRequested();
            if (bytes.Length - posicao < 12) Rejeitar();
            var tamanho = BinaryPrimitives.ReadUInt32BigEndian(bytes[posicao..]);
            if (tamanho > bytes.Length - posicao - 12) Rejeitar();
            var tipo = bytes.Slice(posicao + 4, 4);
            var conteudo = bytes.Slice(posicao + 8, (int)tamanho);
            var esperado = BinaryPrimitives.ReadUInt32BigEndian(bytes[(posicao + 8 + (int)tamanho)..]);
            if (Crc(bytes.Slice(posicao + 4, 4 + (int)tamanho), token) != esperado) Rejeitar();
            if (!cabecalho && !tipo.SequenceEqual("IHDR"u8)) Rejeitar();
            if (tipo.SequenceEqual("acTL"u8) || tipo.SequenceEqual("fcTL"u8) || tipo.SequenceEqual("fdAT"u8)) Rejeitar();
            if (tipo.SequenceEqual("IHDR"u8))
            {
                if (cabecalho || tamanho != 13) Rejeitar();
                ValidarDimensoes(BinaryPrimitives.ReadInt32BigEndian(conteudo),
                    BinaryPrimitives.ReadInt32BigEndian(conteudo[4..]));
                cabecalho = true;
            }
            else if (tipo.SequenceEqual("IDAT"u8))
            {
                if (encerrouDados) Rejeitar();
                dados = true;
            }
            else
            {
                if (dados) encerrouDados = true;
                if (tipo.SequenceEqual("IEND"u8))
                {
                    if (!dados || tamanho != 0 || posicao + 12 != bytes.Length) Rejeitar();
                    return;
                }
                if ((tipo[0] & 32) == 0 && !tipo.SequenceEqual("PLTE"u8)) Rejeitar();
            }
            posicao += 12 + (int)tamanho;
        }
        Rejeitar();
    }

    private static uint Crc(ReadOnlySpan<byte> bytes, CancellationToken token)
    {
        var crc = uint.MaxValue;
        for (var i = 0; i < bytes.Length; i++)
        {
            if ((i & 8191) == 0) token.ThrowIfCancellationRequested();
            crc ^= bytes[i];
            for (var bit = 0; bit < 8; bit++)
                crc = (crc >> 1) ^ ((crc & 1) == 1 ? 0xedb88320u : 0);
        }
        return ~crc;
    }

    [System.Diagnostics.CodeAnalysis.DoesNotReturn]
    private static void Rejeitar(FalhaProcessamentoImagem falha = FalhaProcessamentoImagem.Invalida) =>
        throw new ProcessamentoImagemException(falha);
}

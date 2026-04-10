/**
 * Read the raw body from a Web API Request as a Buffer.
 *
 * Next.js App Router route handlers receive a standard `Request` object.
 * By default the body is a ReadableStream — this helper consumes it into
 * a Buffer suitable for HMAC verification, which MUST operate on the
 * original bytes (not a re-serialized JSON string).
 */
export async function getRawBody(request: Request): Promise<Buffer> {
  if (!request.body) {
    throw new Error("Request body is null — the stream may have already been consumed");
  }

  const arrayBuffer = await request.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

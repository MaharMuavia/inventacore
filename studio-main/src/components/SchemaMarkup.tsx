export type JsonLdSchema = Record<string, unknown>;

export type SchemaMarkupEntry = {
  id: string;
  schema: JsonLdSchema;
};

function toJsonLd(schema: JsonLdSchema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function SchemaMarkup({ schemas }: { schemas: SchemaMarkupEntry[] }) {
  return (
    <>
      {schemas.map(({ id, schema }) => (
        <script
          key={id}
          id={id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
    </>
  );
}

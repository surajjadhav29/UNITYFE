type JsonLdObject = Record<string, unknown>;

function withoutContext(node: JsonLdObject): JsonLdObject {
  const { '@context': _removed, ...rest } = node;
  return rest;
}

export function jsonLdGraph(...nodes: (JsonLdObject | undefined)[]): JsonLdObject {
  const graph = nodes.filter((n): n is JsonLdObject => Boolean(n)).map(withoutContext);
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
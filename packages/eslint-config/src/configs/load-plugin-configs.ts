export async function loadPluginConfigs<Configs>(specifier: string): Promise<Configs> {
  // Resolve optional peers at runtime so the base workspace can build without them.
  const { default: plugin }: { default: { configs: Configs } } = await import(specifier);
  return plugin.configs;
}

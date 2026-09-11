export function parseCommand(command: string) {
  return {
    command,
    tokens: command.trim().split(/\s+/).filter(Boolean),
  };
}

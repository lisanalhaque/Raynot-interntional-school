const writeLog = (stream, level, message, meta) => {
  const timestamp = new Date().toISOString();
  const payload = meta ? ` ${JSON.stringify(meta)}` : '';
  stream.write(`[${timestamp}] ${level}: ${message}${payload}\n`);
};

export const logger = {
  info: (message, meta) => writeLog(process.stdout, 'INFO', message, meta),
  warn: (message, meta) => writeLog(process.stderr, 'WARN', message, meta),
  error: (message, meta) => writeLog(process.stderr, 'ERROR', message, meta),
};

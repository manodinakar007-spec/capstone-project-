import tracer from 'dd-trace';

tracer.init({
  service: 'nexusfinance-backend',
  env: process.env.NEXUS_ENVIRONMENT ?? 'development',
  version: process.env.npm_package_version ?? '1.0.0',
  logInjection: true,
  runtimeMetrics: true,
  profiling: process.env.NEXUS_ENVIRONMENT === 'production',
  plugins: true,
});

export default tracer;

# 001: Standalone components and enforced boundaries

All components, directives and pipes are standalone. Routes are lazy per feature. Boundaries are
enforced by lint (tags by type and scope). A single Angular app is fine up to ~20–30 features; beyond
that, or with several apps sharing code, move to an Nx workspace with libraries (same rules).

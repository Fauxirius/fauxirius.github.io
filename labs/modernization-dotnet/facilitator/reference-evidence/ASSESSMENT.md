# Modernization assessment

## Source evidence

The pinned StoreCore project targets .NET 10 but retains SystemWebAdapters, YARP, an in-memory EF provider, a synchronous service interface, and a legacy `eShopLite.StoreFx.Models` namespace reference. The default exercise must confirm the actual files at the pinned commit before relying on this inventory.

## Risk-ranked seams

1. Missing characterization around the service boundary makes any later change difficult to prove.
2. Legacy namespace references can hide migration coupling.
3. Synchronous materialization and in-memory persistence are separate modernization decisions.
4. Removing SystemWebAdapters/YARP can change routing and must not be bundled into a service-only slice.

## Missing evidence

Caller behavior, ordering expectations, error semantics, production persistence requirements, and operational traffic assumptions are not established by source inspection alone. Add characterization and owner confirmation before selecting those changes.


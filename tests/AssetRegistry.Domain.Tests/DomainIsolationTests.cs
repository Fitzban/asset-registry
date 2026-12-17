using AssetRegistry.Domain;

namespace AssetRegistry.Domain.Tests;

public class DomainIsolationTests
{
    // Enforces docs/agentic-patterns.md rule 8: the Domain references only the base class library.
    [Fact]
    public void Domain_references_only_the_base_class_library()
    {
        var references = typeof(AssemblyMarker).Assembly
            .GetReferencedAssemblies()
            .Select(reference => reference.Name ?? string.Empty);

        var outsideBcl = references
            .Where(name => !name.StartsWith("System", StringComparison.Ordinal)
                        && name != "netstandard"
                        && name != "mscorlib")
            .ToList();

        Assert.Empty(outsideBcl);
    }
}

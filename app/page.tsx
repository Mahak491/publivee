import schema from "@/schema/page.schema.json";
import { componentRegistry } from "@/components/registry";

export default function Home() {
  return (
    <main>
      {schema.map((section: any) => {
        const Component =
          componentRegistry[
            section.type as keyof typeof componentRegistry
          ];

        if (!Component) {
          console.warn(`Unknown component: ${section.type}`);
          return null;
        }

        return <Component key={section.id} {...section.props} />;
      })}
    </main>
  );
}

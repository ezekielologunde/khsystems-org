import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ResourceItem } from "@/lib/content/resources";

const LINK = "inline-block py-1 font-semibold text-primary underline-offset-4 hover:underline";

function Phone({ label, number }: { label: string; number: string }) {
  return (
    <p>
      {label}:{" "}
      <a href={`tel:${number.replace(/\D/g, "")}`} className={LINK}>
        {number}
      </a>
    </p>
  );
}

/** Cards for one resource category, on /resources and /staff. */
export function ResourceGrid({ items }: { items: ResourceItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.name}>
          <CardHeader>
            <CardTitle className="text-base leading-snug">{item.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            {item.audience ? <p className="font-semibold">{item.audience}</p> : null}
            <p>{item.description}</p>
            {item.phone ? <Phone label="Phone" number={item.phone} /> : null}
            {item.shelterPhone ? <Phone label="Shelter" number={item.shelterPhone} /> : null}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${item.name} (opens in a new tab)`}
              className={LINK}
            >
              Visit {item.name}
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

import { CopyIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Text } from "@/shared/ui/typography";
import type { OpenUser } from "./adminUser";

export function UserFacts({
  uid,
  facts,
  onCopyId,
}: {
  uid: string;
  facts: OpenUser["facts"];
  onCopyId: () => void;
}) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
      <div>
        <dt>
          <Text variant="small">User ID</Text>
        </dt>
        <dd className="flex items-center gap-1">
          <Text>{uid}</Text>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Copy user ID"
            className="-my-1"
            onClick={onCopyId}
          >
            <CopyIcon weight="bold" />
          </Button>
        </dd>
      </div>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>
            <Text variant="small">{fact.label}</Text>
          </dt>
          <dd>
            <Text>{fact.value}</Text>
          </dd>
        </div>
      ))}
    </dl>
  );
}

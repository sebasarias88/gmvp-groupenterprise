import { parentCompany } from "@/content/site";

/** The holding, shown apart from the four operating companies. */
export function ParentCard() {
  return (
    <div data-reveal="up" className="bg-brand grid gap-5 rounded-[14px] p-6 text-white sm:p-9 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14 lg:p-11">
      <div>
        <h3 className="title-md">{parentCompany.name}</h3>
        <p className="mt-1.5 text-lg font-semibold">{parentCompany.role}, {parentCompany.legalName}</p>
      </div>
      <p className="text-lg leading-relaxed">{parentCompany.text}</p>
    </div>
  );
}

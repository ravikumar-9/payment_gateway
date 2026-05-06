"use client";

type Props = {
  watch: (field: string) => string;
};

export const CardPreview = ({ watch }: Props) => {
  const number = watch("cardNumber") || "";
  const name = watch("name") || "";
  const expiry = watch("expiry") || "";

  const formattedNumber =
    number || "#### #### #### ####";

  const formattedName =
    name || "YOUR NAME";

  const formattedExpiry =
    expiry || "MM/YY";

  return (
    <div className="relative w-full rounded-2xl p-5 bg-linear-to-br from-zinc-900 to-zinc-700 text-white shadow-md">
      
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs tracking-widest text-muted-foreground">
          CARD
        </span>
        <span className="text-xs uppercase opacity-70">
          {number.startsWith("4")
            ? "VISA"
            : number.startsWith("5")
            ? "MASTERCARD"
            : number.startsWith("3")
            ? "AMEX"
            : ""}
        </span>
      </div>

      <div className="text-lg tracking-widest font-medium mb-6">
        {formattedNumber}
      </div>

      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] uppercase text-muted-foreground">
            Card Holder
          </p>
          <p className="text-sm font-medium tracking-wide">
            {formattedName}
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase text-muted-foreground">
            Expires
          </p>
          <p className="text-sm font-medium">
            {formattedExpiry}
          </p>
        </div>
      </div>
    </div>
  );
};
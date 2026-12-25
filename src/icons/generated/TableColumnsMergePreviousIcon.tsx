import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsMergePreviousIconLight as TableColumnsMergePreviousIconLightClassic, TableColumnsMergePreviousIconRegular as TableColumnsMergePreviousIconRegularClassic, TableColumnsMergePreviousIconSolid as TableColumnsMergePreviousIconSolidClassic, TableColumnsMergePreviousIconThin as TableColumnsMergePreviousIconThinClassic } from "../static/classic/t.js";
import { TableColumnsMergePreviousIconDefault as TableColumnsMergePreviousIconDefaultDuotone, TableColumnsMergePreviousIconLight as TableColumnsMergePreviousIconLightDuotone, TableColumnsMergePreviousIconRegular as TableColumnsMergePreviousIconRegularDuotone, TableColumnsMergePreviousIconThin as TableColumnsMergePreviousIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsMergePreviousIconLight as TableColumnsMergePreviousIconLightSharp, TableColumnsMergePreviousIconRegular as TableColumnsMergePreviousIconRegularSharp, TableColumnsMergePreviousIconSolid as TableColumnsMergePreviousIconSolidSharp, TableColumnsMergePreviousIconThin as TableColumnsMergePreviousIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsMergePreviousIconLight as TableColumnsMergePreviousIconLightSharpDuotone, TableColumnsMergePreviousIconRegular as TableColumnsMergePreviousIconRegularSharpDuotone, TableColumnsMergePreviousIconSolid as TableColumnsMergePreviousIconSolidSharpDuotone, TableColumnsMergePreviousIconThin as TableColumnsMergePreviousIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsMergePreviousIconLightClassic,
    "regular": TableColumnsMergePreviousIconRegularClassic,
    "solid": TableColumnsMergePreviousIconSolidClassic,
    "thin": TableColumnsMergePreviousIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsMergePreviousIconDefaultDuotone,
    "light": TableColumnsMergePreviousIconLightDuotone,
    "regular": TableColumnsMergePreviousIconRegularDuotone,
    "thin": TableColumnsMergePreviousIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsMergePreviousIconLightSharp,
    "regular": TableColumnsMergePreviousIconRegularSharp,
    "solid": TableColumnsMergePreviousIconSolidSharp,
    "thin": TableColumnsMergePreviousIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsMergePreviousIconLightSharpDuotone,
    "regular": TableColumnsMergePreviousIconRegularSharpDuotone,
    "solid": TableColumnsMergePreviousIconSolidSharpDuotone,
    "thin": TableColumnsMergePreviousIconThinSharpDuotone,
  },
};

export const TableColumnsMergePreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

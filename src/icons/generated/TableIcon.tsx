import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableIconLight as TableIconLightClassic, TableIconRegular as TableIconRegularClassic, TableIconSolid as TableIconSolidClassic, TableIconThin as TableIconThinClassic } from "../static/classic/t.js";
import { TableIconDefault as TableIconDefaultDuotone, TableIconLight as TableIconLightDuotone, TableIconRegular as TableIconRegularDuotone, TableIconThin as TableIconThinDuotone } from "../static/duotone/t.js";
import { TableIconLight as TableIconLightSharp, TableIconRegular as TableIconRegularSharp, TableIconSolid as TableIconSolidSharp, TableIconThin as TableIconThinSharp } from "../static/sharp/t.js";
import { TableIconLight as TableIconLightSharpDuotone, TableIconRegular as TableIconRegularSharpDuotone, TableIconSolid as TableIconSolidSharpDuotone, TableIconThin as TableIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableIconLightClassic,
    "regular": TableIconRegularClassic,
    "solid": TableIconSolidClassic,
    "thin": TableIconThinClassic,
  },
  "duotone": {
    "default": TableIconDefaultDuotone,
    "light": TableIconLightDuotone,
    "regular": TableIconRegularDuotone,
    "thin": TableIconThinDuotone,
  },
  "sharp": {
    "light": TableIconLightSharp,
    "regular": TableIconRegularSharp,
    "solid": TableIconSolidSharp,
    "thin": TableIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableIconLightSharpDuotone,
    "regular": TableIconRegularSharpDuotone,
    "solid": TableIconSolidSharpDuotone,
    "thin": TableIconThinSharpDuotone,
  },
};

export const TableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

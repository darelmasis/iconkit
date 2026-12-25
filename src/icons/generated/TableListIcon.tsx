import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableListIconLight as TableListIconLightClassic, TableListIconRegular as TableListIconRegularClassic, TableListIconSolid as TableListIconSolidClassic, TableListIconThin as TableListIconThinClassic } from "../static/classic/t.js";
import { TableListIconDefault as TableListIconDefaultDuotone, TableListIconLight as TableListIconLightDuotone, TableListIconRegular as TableListIconRegularDuotone, TableListIconThin as TableListIconThinDuotone } from "../static/duotone/t.js";
import { TableListIconLight as TableListIconLightSharp, TableListIconRegular as TableListIconRegularSharp, TableListIconSolid as TableListIconSolidSharp, TableListIconThin as TableListIconThinSharp } from "../static/sharp/t.js";
import { TableListIconLight as TableListIconLightSharpDuotone, TableListIconRegular as TableListIconRegularSharpDuotone, TableListIconSolid as TableListIconSolidSharpDuotone, TableListIconThin as TableListIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableListIconLightClassic,
    "regular": TableListIconRegularClassic,
    "solid": TableListIconSolidClassic,
    "thin": TableListIconThinClassic,
  },
  "duotone": {
    "default": TableListIconDefaultDuotone,
    "light": TableListIconLightDuotone,
    "regular": TableListIconRegularDuotone,
    "thin": TableListIconThinDuotone,
  },
  "sharp": {
    "light": TableListIconLightSharp,
    "regular": TableListIconRegularSharp,
    "solid": TableListIconSolidSharp,
    "thin": TableListIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableListIconLightSharpDuotone,
    "regular": TableListIconRegularSharpDuotone,
    "solid": TableListIconSolidSharpDuotone,
    "thin": TableListIconThinSharpDuotone,
  },
};

export const TableListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

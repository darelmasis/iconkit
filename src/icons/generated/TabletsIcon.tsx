import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletsIconLight as TabletsIconLightClassic, TabletsIconRegular as TabletsIconRegularClassic, TabletsIconSolid as TabletsIconSolidClassic, TabletsIconThin as TabletsIconThinClassic } from "../static/classic/t.js";
import { TabletsIconDefault as TabletsIconDefaultDuotone, TabletsIconLight as TabletsIconLightDuotone, TabletsIconRegular as TabletsIconRegularDuotone, TabletsIconThin as TabletsIconThinDuotone } from "../static/duotone/t.js";
import { TabletsIconLight as TabletsIconLightSharp, TabletsIconRegular as TabletsIconRegularSharp, TabletsIconSolid as TabletsIconSolidSharp, TabletsIconThin as TabletsIconThinSharp } from "../static/sharp/t.js";
import { TabletsIconLight as TabletsIconLightSharpDuotone, TabletsIconRegular as TabletsIconRegularSharpDuotone, TabletsIconSolid as TabletsIconSolidSharpDuotone, TabletsIconThin as TabletsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletsIconLightClassic,
    "regular": TabletsIconRegularClassic,
    "solid": TabletsIconSolidClassic,
    "thin": TabletsIconThinClassic,
  },
  "duotone": {
    "default": TabletsIconDefaultDuotone,
    "light": TabletsIconLightDuotone,
    "regular": TabletsIconRegularDuotone,
    "thin": TabletsIconThinDuotone,
  },
  "sharp": {
    "light": TabletsIconLightSharp,
    "regular": TabletsIconRegularSharp,
    "solid": TabletsIconSolidSharp,
    "thin": TabletsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletsIconLightSharpDuotone,
    "regular": TabletsIconRegularSharpDuotone,
    "solid": TabletsIconSolidSharpDuotone,
    "thin": TabletsIconThinSharpDuotone,
  },
};

export const TabletsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

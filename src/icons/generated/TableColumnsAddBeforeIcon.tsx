import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsAddBeforeIconLight as TableColumnsAddBeforeIconLightClassic, TableColumnsAddBeforeIconRegular as TableColumnsAddBeforeIconRegularClassic, TableColumnsAddBeforeIconSolid as TableColumnsAddBeforeIconSolidClassic, TableColumnsAddBeforeIconThin as TableColumnsAddBeforeIconThinClassic } from "../static/classic/t.js";
import { TableColumnsAddBeforeIconDefault as TableColumnsAddBeforeIconDefaultDuotone, TableColumnsAddBeforeIconLight as TableColumnsAddBeforeIconLightDuotone, TableColumnsAddBeforeIconRegular as TableColumnsAddBeforeIconRegularDuotone, TableColumnsAddBeforeIconThin as TableColumnsAddBeforeIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsAddBeforeIconLight as TableColumnsAddBeforeIconLightSharp, TableColumnsAddBeforeIconRegular as TableColumnsAddBeforeIconRegularSharp, TableColumnsAddBeforeIconSolid as TableColumnsAddBeforeIconSolidSharp, TableColumnsAddBeforeIconThin as TableColumnsAddBeforeIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsAddBeforeIconLight as TableColumnsAddBeforeIconLightSharpDuotone, TableColumnsAddBeforeIconRegular as TableColumnsAddBeforeIconRegularSharpDuotone, TableColumnsAddBeforeIconSolid as TableColumnsAddBeforeIconSolidSharpDuotone, TableColumnsAddBeforeIconThin as TableColumnsAddBeforeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsAddBeforeIconLightClassic,
    "regular": TableColumnsAddBeforeIconRegularClassic,
    "solid": TableColumnsAddBeforeIconSolidClassic,
    "thin": TableColumnsAddBeforeIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsAddBeforeIconDefaultDuotone,
    "light": TableColumnsAddBeforeIconLightDuotone,
    "regular": TableColumnsAddBeforeIconRegularDuotone,
    "thin": TableColumnsAddBeforeIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsAddBeforeIconLightSharp,
    "regular": TableColumnsAddBeforeIconRegularSharp,
    "solid": TableColumnsAddBeforeIconSolidSharp,
    "thin": TableColumnsAddBeforeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsAddBeforeIconLightSharpDuotone,
    "regular": TableColumnsAddBeforeIconRegularSharpDuotone,
    "solid": TableColumnsAddBeforeIconSolidSharpDuotone,
    "thin": TableColumnsAddBeforeIconThinSharpDuotone,
  },
};

export const TableColumnsAddBeforeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

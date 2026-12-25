import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsAddAfterIconLight as TableColumnsAddAfterIconLightClassic, TableColumnsAddAfterIconRegular as TableColumnsAddAfterIconRegularClassic, TableColumnsAddAfterIconSolid as TableColumnsAddAfterIconSolidClassic, TableColumnsAddAfterIconThin as TableColumnsAddAfterIconThinClassic } from "../static/classic/t.js";
import { TableColumnsAddAfterIconDefault as TableColumnsAddAfterIconDefaultDuotone, TableColumnsAddAfterIconLight as TableColumnsAddAfterIconLightDuotone, TableColumnsAddAfterIconRegular as TableColumnsAddAfterIconRegularDuotone, TableColumnsAddAfterIconThin as TableColumnsAddAfterIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsAddAfterIconLight as TableColumnsAddAfterIconLightSharp, TableColumnsAddAfterIconRegular as TableColumnsAddAfterIconRegularSharp, TableColumnsAddAfterIconSolid as TableColumnsAddAfterIconSolidSharp, TableColumnsAddAfterIconThin as TableColumnsAddAfterIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsAddAfterIconLight as TableColumnsAddAfterIconLightSharpDuotone, TableColumnsAddAfterIconRegular as TableColumnsAddAfterIconRegularSharpDuotone, TableColumnsAddAfterIconSolid as TableColumnsAddAfterIconSolidSharpDuotone, TableColumnsAddAfterIconThin as TableColumnsAddAfterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsAddAfterIconLightClassic,
    "regular": TableColumnsAddAfterIconRegularClassic,
    "solid": TableColumnsAddAfterIconSolidClassic,
    "thin": TableColumnsAddAfterIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsAddAfterIconDefaultDuotone,
    "light": TableColumnsAddAfterIconLightDuotone,
    "regular": TableColumnsAddAfterIconRegularDuotone,
    "thin": TableColumnsAddAfterIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsAddAfterIconLightSharp,
    "regular": TableColumnsAddAfterIconRegularSharp,
    "solid": TableColumnsAddAfterIconSolidSharp,
    "thin": TableColumnsAddAfterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsAddAfterIconLightSharpDuotone,
    "regular": TableColumnsAddAfterIconRegularSharpDuotone,
    "solid": TableColumnsAddAfterIconSolidSharpDuotone,
    "thin": TableColumnsAddAfterIconThinSharpDuotone,
  },
};

export const TableColumnsAddAfterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

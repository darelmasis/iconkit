import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TablePicnicIconLight as TablePicnicIconLightClassic, TablePicnicIconRegular as TablePicnicIconRegularClassic, TablePicnicIconSolid as TablePicnicIconSolidClassic, TablePicnicIconThin as TablePicnicIconThinClassic } from "../static/classic/t.js";
import { TablePicnicIconDefault as TablePicnicIconDefaultDuotone, TablePicnicIconLight as TablePicnicIconLightDuotone, TablePicnicIconRegular as TablePicnicIconRegularDuotone, TablePicnicIconThin as TablePicnicIconThinDuotone } from "../static/duotone/t.js";
import { TablePicnicIconLight as TablePicnicIconLightSharp, TablePicnicIconRegular as TablePicnicIconRegularSharp, TablePicnicIconSolid as TablePicnicIconSolidSharp, TablePicnicIconThin as TablePicnicIconThinSharp } from "../static/sharp/t.js";
import { TablePicnicIconLight as TablePicnicIconLightSharpDuotone, TablePicnicIconRegular as TablePicnicIconRegularSharpDuotone, TablePicnicIconSolid as TablePicnicIconSolidSharpDuotone, TablePicnicIconThin as TablePicnicIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TablePicnicIconLightClassic,
    "regular": TablePicnicIconRegularClassic,
    "solid": TablePicnicIconSolidClassic,
    "thin": TablePicnicIconThinClassic,
  },
  "duotone": {
    "default": TablePicnicIconDefaultDuotone,
    "light": TablePicnicIconLightDuotone,
    "regular": TablePicnicIconRegularDuotone,
    "thin": TablePicnicIconThinDuotone,
  },
  "sharp": {
    "light": TablePicnicIconLightSharp,
    "regular": TablePicnicIconRegularSharp,
    "solid": TablePicnicIconSolidSharp,
    "thin": TablePicnicIconThinSharp,
  },
  "sharp-duotone": {
    "light": TablePicnicIconLightSharpDuotone,
    "regular": TablePicnicIconRegularSharpDuotone,
    "solid": TablePicnicIconSolidSharpDuotone,
    "thin": TablePicnicIconThinSharpDuotone,
  },
};

export const TablePicnicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableSlashIconLight as TableSlashIconLightClassic, TableSlashIconRegular as TableSlashIconRegularClassic, TableSlashIconSolid as TableSlashIconSolidClassic, TableSlashIconThin as TableSlashIconThinClassic } from "../static/classic/t.js";
import { TableSlashIconDefault as TableSlashIconDefaultDuotone, TableSlashIconLight as TableSlashIconLightDuotone, TableSlashIconRegular as TableSlashIconRegularDuotone, TableSlashIconThin as TableSlashIconThinDuotone } from "../static/duotone/t.js";
import { TableSlashIconLight as TableSlashIconLightSharp, TableSlashIconRegular as TableSlashIconRegularSharp, TableSlashIconSolid as TableSlashIconSolidSharp, TableSlashIconThin as TableSlashIconThinSharp } from "../static/sharp/t.js";
import { TableSlashIconLight as TableSlashIconLightSharpDuotone, TableSlashIconRegular as TableSlashIconRegularSharpDuotone, TableSlashIconSolid as TableSlashIconSolidSharpDuotone, TableSlashIconThin as TableSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableSlashIconLightClassic,
    "regular": TableSlashIconRegularClassic,
    "solid": TableSlashIconSolidClassic,
    "thin": TableSlashIconThinClassic,
  },
  "duotone": {
    "default": TableSlashIconDefaultDuotone,
    "light": TableSlashIconLightDuotone,
    "regular": TableSlashIconRegularDuotone,
    "thin": TableSlashIconThinDuotone,
  },
  "sharp": {
    "light": TableSlashIconLightSharp,
    "regular": TableSlashIconRegularSharp,
    "solid": TableSlashIconSolidSharp,
    "thin": TableSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableSlashIconLightSharpDuotone,
    "regular": TableSlashIconRegularSharpDuotone,
    "solid": TableSlashIconSolidSharpDuotone,
    "thin": TableSlashIconThinSharpDuotone,
  },
};

export const TableSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

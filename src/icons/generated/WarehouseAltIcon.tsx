import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WarehouseAltIconLight as WarehouseAltIconLightClassic, WarehouseAltIconRegular as WarehouseAltIconRegularClassic, WarehouseAltIconSolid as WarehouseAltIconSolidClassic, WarehouseAltIconThin as WarehouseAltIconThinClassic } from "../static/classic/w.js";
import { WarehouseAltIconDefault as WarehouseAltIconDefaultDuotone, WarehouseAltIconLight as WarehouseAltIconLightDuotone, WarehouseAltIconRegular as WarehouseAltIconRegularDuotone, WarehouseAltIconThin as WarehouseAltIconThinDuotone } from "../static/duotone/w.js";
import { WarehouseAltIconLight as WarehouseAltIconLightSharp, WarehouseAltIconRegular as WarehouseAltIconRegularSharp, WarehouseAltIconSolid as WarehouseAltIconSolidSharp, WarehouseAltIconThin as WarehouseAltIconThinSharp } from "../static/sharp/w.js";
import { WarehouseAltIconLight as WarehouseAltIconLightSharpDuotone, WarehouseAltIconRegular as WarehouseAltIconRegularSharpDuotone, WarehouseAltIconSolid as WarehouseAltIconSolidSharpDuotone, WarehouseAltIconThin as WarehouseAltIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WarehouseAltIconLightClassic,
    "regular": WarehouseAltIconRegularClassic,
    "solid": WarehouseAltIconSolidClassic,
    "thin": WarehouseAltIconThinClassic,
  },
  "duotone": {
    "default": WarehouseAltIconDefaultDuotone,
    "light": WarehouseAltIconLightDuotone,
    "regular": WarehouseAltIconRegularDuotone,
    "thin": WarehouseAltIconThinDuotone,
  },
  "sharp": {
    "light": WarehouseAltIconLightSharp,
    "regular": WarehouseAltIconRegularSharp,
    "solid": WarehouseAltIconSolidSharp,
    "thin": WarehouseAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": WarehouseAltIconLightSharpDuotone,
    "regular": WarehouseAltIconRegularSharpDuotone,
    "solid": WarehouseAltIconSolidSharpDuotone,
    "thin": WarehouseAltIconThinSharpDuotone,
  },
};

export const WarehouseAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WarehouseIconLight as WarehouseIconLightClassic, WarehouseIconRegular as WarehouseIconRegularClassic, WarehouseIconSolid as WarehouseIconSolidClassic, WarehouseIconThin as WarehouseIconThinClassic } from "../static/classic/w.js";
import { WarehouseIconDefault as WarehouseIconDefaultDuotone, WarehouseIconLight as WarehouseIconLightDuotone, WarehouseIconRegular as WarehouseIconRegularDuotone, WarehouseIconThin as WarehouseIconThinDuotone } from "../static/duotone/w.js";
import { WarehouseIconLight as WarehouseIconLightSharp, WarehouseIconRegular as WarehouseIconRegularSharp, WarehouseIconSolid as WarehouseIconSolidSharp, WarehouseIconThin as WarehouseIconThinSharp } from "../static/sharp/w.js";
import { WarehouseIconLight as WarehouseIconLightSharpDuotone, WarehouseIconRegular as WarehouseIconRegularSharpDuotone, WarehouseIconSolid as WarehouseIconSolidSharpDuotone, WarehouseIconThin as WarehouseIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WarehouseIconLightClassic,
    "regular": WarehouseIconRegularClassic,
    "solid": WarehouseIconSolidClassic,
    "thin": WarehouseIconThinClassic,
  },
  "duotone": {
    "default": WarehouseIconDefaultDuotone,
    "light": WarehouseIconLightDuotone,
    "regular": WarehouseIconRegularDuotone,
    "thin": WarehouseIconThinDuotone,
  },
  "sharp": {
    "light": WarehouseIconLightSharp,
    "regular": WarehouseIconRegularSharp,
    "solid": WarehouseIconSolidSharp,
    "thin": WarehouseIconThinSharp,
  },
  "sharp-duotone": {
    "light": WarehouseIconLightSharpDuotone,
    "regular": WarehouseIconRegularSharpDuotone,
    "solid": WarehouseIconSolidSharpDuotone,
    "thin": WarehouseIconThinSharpDuotone,
  },
};

export const WarehouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InventoryIconLight as InventoryIconLightClassic, InventoryIconRegular as InventoryIconRegularClassic, InventoryIconSolid as InventoryIconSolidClassic, InventoryIconThin as InventoryIconThinClassic } from "../static/classic/i.js";
import { InventoryIconDefault as InventoryIconDefaultDuotone, InventoryIconLight as InventoryIconLightDuotone, InventoryIconRegular as InventoryIconRegularDuotone, InventoryIconThin as InventoryIconThinDuotone } from "../static/duotone/i.js";
import { InventoryIconLight as InventoryIconLightSharp, InventoryIconRegular as InventoryIconRegularSharp, InventoryIconSolid as InventoryIconSolidSharp, InventoryIconThin as InventoryIconThinSharp } from "../static/sharp/i.js";
import { InventoryIconLight as InventoryIconLightSharpDuotone, InventoryIconRegular as InventoryIconRegularSharpDuotone, InventoryIconSolid as InventoryIconSolidSharpDuotone, InventoryIconThin as InventoryIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InventoryIconLightClassic,
    "regular": InventoryIconRegularClassic,
    "solid": InventoryIconSolidClassic,
    "thin": InventoryIconThinClassic,
  },
  "duotone": {
    "default": InventoryIconDefaultDuotone,
    "light": InventoryIconLightDuotone,
    "regular": InventoryIconRegularDuotone,
    "thin": InventoryIconThinDuotone,
  },
  "sharp": {
    "light": InventoryIconLightSharp,
    "regular": InventoryIconRegularSharp,
    "solid": InventoryIconSolidSharp,
    "thin": InventoryIconThinSharp,
  },
  "sharp-duotone": {
    "light": InventoryIconLightSharpDuotone,
    "regular": InventoryIconRegularSharpDuotone,
    "solid": InventoryIconSolidSharpDuotone,
    "thin": InventoryIconThinSharpDuotone,
  },
};

export const InventoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

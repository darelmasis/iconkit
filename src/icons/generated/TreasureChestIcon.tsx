import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreasureChestIconLight as TreasureChestIconLightClassic, TreasureChestIconRegular as TreasureChestIconRegularClassic, TreasureChestIconSolid as TreasureChestIconSolidClassic, TreasureChestIconThin as TreasureChestIconThinClassic } from "../static/classic/t.js";
import { TreasureChestIconDefault as TreasureChestIconDefaultDuotone, TreasureChestIconLight as TreasureChestIconLightDuotone, TreasureChestIconRegular as TreasureChestIconRegularDuotone, TreasureChestIconThin as TreasureChestIconThinDuotone } from "../static/duotone/t.js";
import { TreasureChestIconRegular as TreasureChestIconRegularPixel } from "../static/pixel/t.js";
import { TreasureChestIconLight as TreasureChestIconLightSharp, TreasureChestIconRegular as TreasureChestIconRegularSharp, TreasureChestIconSolid as TreasureChestIconSolidSharp, TreasureChestIconThin as TreasureChestIconThinSharp } from "../static/sharp/t.js";
import { TreasureChestIconLight as TreasureChestIconLightSharpDuotone, TreasureChestIconRegular as TreasureChestIconRegularSharpDuotone, TreasureChestIconSolid as TreasureChestIconSolidSharpDuotone, TreasureChestIconThin as TreasureChestIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreasureChestIconLightClassic,
    "regular": TreasureChestIconRegularClassic,
    "solid": TreasureChestIconSolidClassic,
    "thin": TreasureChestIconThinClassic,
  },
  "duotone": {
    "default": TreasureChestIconDefaultDuotone,
    "light": TreasureChestIconLightDuotone,
    "regular": TreasureChestIconRegularDuotone,
    "thin": TreasureChestIconThinDuotone,
  },
  "pixel": {
    "regular": TreasureChestIconRegularPixel,
  },
  "sharp": {
    "light": TreasureChestIconLightSharp,
    "regular": TreasureChestIconRegularSharp,
    "solid": TreasureChestIconSolidSharp,
    "thin": TreasureChestIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreasureChestIconLightSharpDuotone,
    "regular": TreasureChestIconRegularSharpDuotone,
    "solid": TreasureChestIconSolidSharpDuotone,
    "thin": TreasureChestIconThinSharpDuotone,
  },
};

export const TreasureChestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

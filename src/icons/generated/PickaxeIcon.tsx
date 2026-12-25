import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PickaxeIconLight as PickaxeIconLightClassic, PickaxeIconRegular as PickaxeIconRegularClassic, PickaxeIconSolid as PickaxeIconSolidClassic, PickaxeIconThin as PickaxeIconThinClassic } from "../static/classic/p.js";
import { PickaxeIconDefault as PickaxeIconDefaultDuotone, PickaxeIconLight as PickaxeIconLightDuotone, PickaxeIconRegular as PickaxeIconRegularDuotone, PickaxeIconThin as PickaxeIconThinDuotone } from "../static/duotone/p.js";
import { PickaxeIconLight as PickaxeIconLightSharp, PickaxeIconRegular as PickaxeIconRegularSharp, PickaxeIconSolid as PickaxeIconSolidSharp, PickaxeIconThin as PickaxeIconThinSharp } from "../static/sharp/p.js";
import { PickaxeIconLight as PickaxeIconLightSharpDuotone, PickaxeIconRegular as PickaxeIconRegularSharpDuotone, PickaxeIconSolid as PickaxeIconSolidSharpDuotone, PickaxeIconThin as PickaxeIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PickaxeIconLightClassic,
    "regular": PickaxeIconRegularClassic,
    "solid": PickaxeIconSolidClassic,
    "thin": PickaxeIconThinClassic,
  },
  "duotone": {
    "default": PickaxeIconDefaultDuotone,
    "light": PickaxeIconLightDuotone,
    "regular": PickaxeIconRegularDuotone,
    "thin": PickaxeIconThinDuotone,
  },
  "sharp": {
    "light": PickaxeIconLightSharp,
    "regular": PickaxeIconRegularSharp,
    "solid": PickaxeIconSolidSharp,
    "thin": PickaxeIconThinSharp,
  },
  "sharp-duotone": {
    "light": PickaxeIconLightSharpDuotone,
    "regular": PickaxeIconRegularSharpDuotone,
    "solid": PickaxeIconSolidSharpDuotone,
    "thin": PickaxeIconThinSharpDuotone,
  },
};

export const PickaxeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WardrobeIconLight as WardrobeIconLightClassic, WardrobeIconRegular as WardrobeIconRegularClassic, WardrobeIconSolid as WardrobeIconSolidClassic, WardrobeIconThin as WardrobeIconThinClassic } from "../static/classic/w.js";
import { WardrobeIconDefault as WardrobeIconDefaultDuotone, WardrobeIconLight as WardrobeIconLightDuotone, WardrobeIconRegular as WardrobeIconRegularDuotone, WardrobeIconThin as WardrobeIconThinDuotone } from "../static/duotone/w.js";
import { WardrobeIconLight as WardrobeIconLightSharp, WardrobeIconRegular as WardrobeIconRegularSharp, WardrobeIconSolid as WardrobeIconSolidSharp, WardrobeIconThin as WardrobeIconThinSharp } from "../static/sharp/w.js";
import { WardrobeIconLight as WardrobeIconLightSharpDuotone, WardrobeIconRegular as WardrobeIconRegularSharpDuotone, WardrobeIconSolid as WardrobeIconSolidSharpDuotone, WardrobeIconThin as WardrobeIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WardrobeIconLightClassic,
    "regular": WardrobeIconRegularClassic,
    "solid": WardrobeIconSolidClassic,
    "thin": WardrobeIconThinClassic,
  },
  "duotone": {
    "default": WardrobeIconDefaultDuotone,
    "light": WardrobeIconLightDuotone,
    "regular": WardrobeIconRegularDuotone,
    "thin": WardrobeIconThinDuotone,
  },
  "sharp": {
    "light": WardrobeIconLightSharp,
    "regular": WardrobeIconRegularSharp,
    "solid": WardrobeIconSolidSharp,
    "thin": WardrobeIconThinSharp,
  },
  "sharp-duotone": {
    "light": WardrobeIconLightSharpDuotone,
    "regular": WardrobeIconRegularSharpDuotone,
    "solid": WardrobeIconSolidSharpDuotone,
    "thin": WardrobeIconThinSharpDuotone,
  },
};

export const WardrobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

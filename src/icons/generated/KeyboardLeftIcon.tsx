import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyboardLeftIconLight as KeyboardLeftIconLightClassic, KeyboardLeftIconRegular as KeyboardLeftIconRegularClassic, KeyboardLeftIconSolid as KeyboardLeftIconSolidClassic, KeyboardLeftIconThin as KeyboardLeftIconThinClassic } from "../static/classic/k.js";
import { KeyboardLeftIconDefault as KeyboardLeftIconDefaultDuotone, KeyboardLeftIconLight as KeyboardLeftIconLightDuotone, KeyboardLeftIconRegular as KeyboardLeftIconRegularDuotone, KeyboardLeftIconThin as KeyboardLeftIconThinDuotone } from "../static/duotone/k.js";
import { KeyboardLeftIconLight as KeyboardLeftIconLightSharp, KeyboardLeftIconRegular as KeyboardLeftIconRegularSharp, KeyboardLeftIconSolid as KeyboardLeftIconSolidSharp, KeyboardLeftIconThin as KeyboardLeftIconThinSharp } from "../static/sharp/k.js";
import { KeyboardLeftIconLight as KeyboardLeftIconLightSharpDuotone, KeyboardLeftIconRegular as KeyboardLeftIconRegularSharpDuotone, KeyboardLeftIconSolid as KeyboardLeftIconSolidSharpDuotone, KeyboardLeftIconThin as KeyboardLeftIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeyboardLeftIconLightClassic,
    "regular": KeyboardLeftIconRegularClassic,
    "solid": KeyboardLeftIconSolidClassic,
    "thin": KeyboardLeftIconThinClassic,
  },
  "duotone": {
    "default": KeyboardLeftIconDefaultDuotone,
    "light": KeyboardLeftIconLightDuotone,
    "regular": KeyboardLeftIconRegularDuotone,
    "thin": KeyboardLeftIconThinDuotone,
  },
  "sharp": {
    "light": KeyboardLeftIconLightSharp,
    "regular": KeyboardLeftIconRegularSharp,
    "solid": KeyboardLeftIconSolidSharp,
    "thin": KeyboardLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyboardLeftIconLightSharpDuotone,
    "regular": KeyboardLeftIconRegularSharpDuotone,
    "solid": KeyboardLeftIconSolidSharpDuotone,
    "thin": KeyboardLeftIconThinSharpDuotone,
  },
};

export const KeyboardLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyboardDownIconLight as KeyboardDownIconLightClassic, KeyboardDownIconRegular as KeyboardDownIconRegularClassic, KeyboardDownIconSolid as KeyboardDownIconSolidClassic, KeyboardDownIconThin as KeyboardDownIconThinClassic } from "../static/classic/k.js";
import { KeyboardDownIconDefault as KeyboardDownIconDefaultDuotone, KeyboardDownIconLight as KeyboardDownIconLightDuotone, KeyboardDownIconRegular as KeyboardDownIconRegularDuotone, KeyboardDownIconThin as KeyboardDownIconThinDuotone } from "../static/duotone/k.js";
import { KeyboardDownIconLight as KeyboardDownIconLightSharp, KeyboardDownIconRegular as KeyboardDownIconRegularSharp, KeyboardDownIconSolid as KeyboardDownIconSolidSharp, KeyboardDownIconThin as KeyboardDownIconThinSharp } from "../static/sharp/k.js";
import { KeyboardDownIconLight as KeyboardDownIconLightSharpDuotone, KeyboardDownIconRegular as KeyboardDownIconRegularSharpDuotone, KeyboardDownIconSolid as KeyboardDownIconSolidSharpDuotone, KeyboardDownIconThin as KeyboardDownIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeyboardDownIconLightClassic,
    "regular": KeyboardDownIconRegularClassic,
    "solid": KeyboardDownIconSolidClassic,
    "thin": KeyboardDownIconThinClassic,
  },
  "duotone": {
    "default": KeyboardDownIconDefaultDuotone,
    "light": KeyboardDownIconLightDuotone,
    "regular": KeyboardDownIconRegularDuotone,
    "thin": KeyboardDownIconThinDuotone,
  },
  "sharp": {
    "light": KeyboardDownIconLightSharp,
    "regular": KeyboardDownIconRegularSharp,
    "solid": KeyboardDownIconSolidSharp,
    "thin": KeyboardDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyboardDownIconLightSharpDuotone,
    "regular": KeyboardDownIconRegularSharpDuotone,
    "solid": KeyboardDownIconSolidSharpDuotone,
    "thin": KeyboardDownIconThinSharpDuotone,
  },
};

export const KeyboardDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

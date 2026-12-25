import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RepeatIconLight as RepeatIconLightClassic, RepeatIconRegular as RepeatIconRegularClassic, RepeatIconSolid as RepeatIconSolidClassic, RepeatIconThin as RepeatIconThinClassic } from "../static/classic/r.js";
import { RepeatIconDefault as RepeatIconDefaultDuotone, RepeatIconLight as RepeatIconLightDuotone, RepeatIconRegular as RepeatIconRegularDuotone, RepeatIconThin as RepeatIconThinDuotone } from "../static/duotone/r.js";
import { RepeatIconLight as RepeatIconLightSharp, RepeatIconRegular as RepeatIconRegularSharp, RepeatIconSolid as RepeatIconSolidSharp, RepeatIconThin as RepeatIconThinSharp } from "../static/sharp/r.js";
import { RepeatIconLight as RepeatIconLightSharpDuotone, RepeatIconRegular as RepeatIconRegularSharpDuotone, RepeatIconSolid as RepeatIconSolidSharpDuotone, RepeatIconThin as RepeatIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RepeatIconLightClassic,
    "regular": RepeatIconRegularClassic,
    "solid": RepeatIconSolidClassic,
    "thin": RepeatIconThinClassic,
  },
  "duotone": {
    "default": RepeatIconDefaultDuotone,
    "light": RepeatIconLightDuotone,
    "regular": RepeatIconRegularDuotone,
    "thin": RepeatIconThinDuotone,
  },
  "sharp": {
    "light": RepeatIconLightSharp,
    "regular": RepeatIconRegularSharp,
    "solid": RepeatIconSolidSharp,
    "thin": RepeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": RepeatIconLightSharpDuotone,
    "regular": RepeatIconRegularSharpDuotone,
    "solid": RepeatIconSolidSharpDuotone,
    "thin": RepeatIconThinSharpDuotone,
  },
};

export const RepeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

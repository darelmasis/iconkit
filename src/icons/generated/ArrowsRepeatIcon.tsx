import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsRepeatIconLight as ArrowsRepeatIconLightClassic, ArrowsRepeatIconRegular as ArrowsRepeatIconRegularClassic, ArrowsRepeatIconSolid as ArrowsRepeatIconSolidClassic, ArrowsRepeatIconThin as ArrowsRepeatIconThinClassic } from "../static/classic/a.js";
import { ArrowsRepeatIconDefault as ArrowsRepeatIconDefaultDuotone, ArrowsRepeatIconLight as ArrowsRepeatIconLightDuotone, ArrowsRepeatIconRegular as ArrowsRepeatIconRegularDuotone, ArrowsRepeatIconThin as ArrowsRepeatIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsRepeatIconLight as ArrowsRepeatIconLightSharp, ArrowsRepeatIconRegular as ArrowsRepeatIconRegularSharp, ArrowsRepeatIconSolid as ArrowsRepeatIconSolidSharp, ArrowsRepeatIconThin as ArrowsRepeatIconThinSharp } from "../static/sharp/a.js";
import { ArrowsRepeatIconLight as ArrowsRepeatIconLightSharpDuotone, ArrowsRepeatIconRegular as ArrowsRepeatIconRegularSharpDuotone, ArrowsRepeatIconSolid as ArrowsRepeatIconSolidSharpDuotone, ArrowsRepeatIconThin as ArrowsRepeatIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsRepeatIconLightClassic,
    "regular": ArrowsRepeatIconRegularClassic,
    "solid": ArrowsRepeatIconSolidClassic,
    "thin": ArrowsRepeatIconThinClassic,
  },
  "duotone": {
    "default": ArrowsRepeatIconDefaultDuotone,
    "light": ArrowsRepeatIconLightDuotone,
    "regular": ArrowsRepeatIconRegularDuotone,
    "thin": ArrowsRepeatIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsRepeatIconLightSharp,
    "regular": ArrowsRepeatIconRegularSharp,
    "solid": ArrowsRepeatIconSolidSharp,
    "thin": ArrowsRepeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsRepeatIconLightSharpDuotone,
    "regular": ArrowsRepeatIconRegularSharpDuotone,
    "solid": ArrowsRepeatIconSolidSharpDuotone,
    "thin": ArrowsRepeatIconThinSharpDuotone,
  },
};

export const ArrowsRepeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

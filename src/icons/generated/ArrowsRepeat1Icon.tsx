import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsRepeat1IconLight as ArrowsRepeat1IconLightClassic, ArrowsRepeat1IconRegular as ArrowsRepeat1IconRegularClassic, ArrowsRepeat1IconSolid as ArrowsRepeat1IconSolidClassic, ArrowsRepeat1IconThin as ArrowsRepeat1IconThinClassic } from "../static/classic/a.js";
import { ArrowsRepeat1IconDefault as ArrowsRepeat1IconDefaultDuotone, ArrowsRepeat1IconLight as ArrowsRepeat1IconLightDuotone, ArrowsRepeat1IconRegular as ArrowsRepeat1IconRegularDuotone, ArrowsRepeat1IconThin as ArrowsRepeat1IconThinDuotone } from "../static/duotone/a.js";
import { ArrowsRepeat1IconLight as ArrowsRepeat1IconLightSharp, ArrowsRepeat1IconRegular as ArrowsRepeat1IconRegularSharp, ArrowsRepeat1IconSolid as ArrowsRepeat1IconSolidSharp, ArrowsRepeat1IconThin as ArrowsRepeat1IconThinSharp } from "../static/sharp/a.js";
import { ArrowsRepeat1IconLight as ArrowsRepeat1IconLightSharpDuotone, ArrowsRepeat1IconRegular as ArrowsRepeat1IconRegularSharpDuotone, ArrowsRepeat1IconSolid as ArrowsRepeat1IconSolidSharpDuotone, ArrowsRepeat1IconThin as ArrowsRepeat1IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsRepeat1IconLightClassic,
    "regular": ArrowsRepeat1IconRegularClassic,
    "solid": ArrowsRepeat1IconSolidClassic,
    "thin": ArrowsRepeat1IconThinClassic,
  },
  "duotone": {
    "default": ArrowsRepeat1IconDefaultDuotone,
    "light": ArrowsRepeat1IconLightDuotone,
    "regular": ArrowsRepeat1IconRegularDuotone,
    "thin": ArrowsRepeat1IconThinDuotone,
  },
  "sharp": {
    "light": ArrowsRepeat1IconLightSharp,
    "regular": ArrowsRepeat1IconRegularSharp,
    "solid": ArrowsRepeat1IconSolidSharp,
    "thin": ArrowsRepeat1IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsRepeat1IconLightSharpDuotone,
    "regular": ArrowsRepeat1IconRegularSharpDuotone,
    "solid": ArrowsRepeat1IconSolidSharpDuotone,
    "thin": ArrowsRepeat1IconThinSharpDuotone,
  },
};

export const ArrowsRepeat1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

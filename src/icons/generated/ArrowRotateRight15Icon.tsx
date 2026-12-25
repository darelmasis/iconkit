import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateRight15IconLight as ArrowRotateRight15IconLightClassic, ArrowRotateRight15IconRegular as ArrowRotateRight15IconRegularClassic, ArrowRotateRight15IconSolid as ArrowRotateRight15IconSolidClassic, ArrowRotateRight15IconThin as ArrowRotateRight15IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateRight15IconDefault as ArrowRotateRight15IconDefaultDuotone, ArrowRotateRight15IconLight as ArrowRotateRight15IconLightDuotone, ArrowRotateRight15IconRegular as ArrowRotateRight15IconRegularDuotone, ArrowRotateRight15IconThin as ArrowRotateRight15IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateRight15IconLight as ArrowRotateRight15IconLightSharp, ArrowRotateRight15IconRegular as ArrowRotateRight15IconRegularSharp, ArrowRotateRight15IconSolid as ArrowRotateRight15IconSolidSharp, ArrowRotateRight15IconThin as ArrowRotateRight15IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateRight15IconLight as ArrowRotateRight15IconLightSharpDuotone, ArrowRotateRight15IconRegular as ArrowRotateRight15IconRegularSharpDuotone, ArrowRotateRight15IconSolid as ArrowRotateRight15IconSolidSharpDuotone, ArrowRotateRight15IconThin as ArrowRotateRight15IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateRight15IconLightClassic,
    "regular": ArrowRotateRight15IconRegularClassic,
    "solid": ArrowRotateRight15IconSolidClassic,
    "thin": ArrowRotateRight15IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateRight15IconDefaultDuotone,
    "light": ArrowRotateRight15IconLightDuotone,
    "regular": ArrowRotateRight15IconRegularDuotone,
    "thin": ArrowRotateRight15IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateRight15IconLightSharp,
    "regular": ArrowRotateRight15IconRegularSharp,
    "solid": ArrowRotateRight15IconSolidSharp,
    "thin": ArrowRotateRight15IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateRight15IconLightSharpDuotone,
    "regular": ArrowRotateRight15IconRegularSharpDuotone,
    "solid": ArrowRotateRight15IconSolidSharpDuotone,
    "thin": ArrowRotateRight15IconThinSharpDuotone,
  },
};

export const ArrowRotateRight15Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateLeft15IconLight as ArrowRotateLeft15IconLightClassic, ArrowRotateLeft15IconRegular as ArrowRotateLeft15IconRegularClassic, ArrowRotateLeft15IconSolid as ArrowRotateLeft15IconSolidClassic, ArrowRotateLeft15IconThin as ArrowRotateLeft15IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateLeft15IconDefault as ArrowRotateLeft15IconDefaultDuotone, ArrowRotateLeft15IconLight as ArrowRotateLeft15IconLightDuotone, ArrowRotateLeft15IconRegular as ArrowRotateLeft15IconRegularDuotone, ArrowRotateLeft15IconThin as ArrowRotateLeft15IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateLeft15IconLight as ArrowRotateLeft15IconLightSharp, ArrowRotateLeft15IconRegular as ArrowRotateLeft15IconRegularSharp, ArrowRotateLeft15IconSolid as ArrowRotateLeft15IconSolidSharp, ArrowRotateLeft15IconThin as ArrowRotateLeft15IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateLeft15IconLight as ArrowRotateLeft15IconLightSharpDuotone, ArrowRotateLeft15IconRegular as ArrowRotateLeft15IconRegularSharpDuotone, ArrowRotateLeft15IconSolid as ArrowRotateLeft15IconSolidSharpDuotone, ArrowRotateLeft15IconThin as ArrowRotateLeft15IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateLeft15IconLightClassic,
    "regular": ArrowRotateLeft15IconRegularClassic,
    "solid": ArrowRotateLeft15IconSolidClassic,
    "thin": ArrowRotateLeft15IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateLeft15IconDefaultDuotone,
    "light": ArrowRotateLeft15IconLightDuotone,
    "regular": ArrowRotateLeft15IconRegularDuotone,
    "thin": ArrowRotateLeft15IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateLeft15IconLightSharp,
    "regular": ArrowRotateLeft15IconRegularSharp,
    "solid": ArrowRotateLeft15IconSolidSharp,
    "thin": ArrowRotateLeft15IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateLeft15IconLightSharpDuotone,
    "regular": ArrowRotateLeft15IconRegularSharpDuotone,
    "solid": ArrowRotateLeft15IconSolidSharpDuotone,
    "thin": ArrowRotateLeft15IconThinSharpDuotone,
  },
};

export const ArrowRotateLeft15Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

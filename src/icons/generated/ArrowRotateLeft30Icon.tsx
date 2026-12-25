import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateLeft30IconLight as ArrowRotateLeft30IconLightClassic, ArrowRotateLeft30IconRegular as ArrowRotateLeft30IconRegularClassic, ArrowRotateLeft30IconSolid as ArrowRotateLeft30IconSolidClassic, ArrowRotateLeft30IconThin as ArrowRotateLeft30IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateLeft30IconDefault as ArrowRotateLeft30IconDefaultDuotone, ArrowRotateLeft30IconLight as ArrowRotateLeft30IconLightDuotone, ArrowRotateLeft30IconRegular as ArrowRotateLeft30IconRegularDuotone, ArrowRotateLeft30IconThin as ArrowRotateLeft30IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateLeft30IconLight as ArrowRotateLeft30IconLightSharp, ArrowRotateLeft30IconRegular as ArrowRotateLeft30IconRegularSharp, ArrowRotateLeft30IconSolid as ArrowRotateLeft30IconSolidSharp, ArrowRotateLeft30IconThin as ArrowRotateLeft30IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateLeft30IconLight as ArrowRotateLeft30IconLightSharpDuotone, ArrowRotateLeft30IconRegular as ArrowRotateLeft30IconRegularSharpDuotone, ArrowRotateLeft30IconSolid as ArrowRotateLeft30IconSolidSharpDuotone, ArrowRotateLeft30IconThin as ArrowRotateLeft30IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateLeft30IconLightClassic,
    "regular": ArrowRotateLeft30IconRegularClassic,
    "solid": ArrowRotateLeft30IconSolidClassic,
    "thin": ArrowRotateLeft30IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateLeft30IconDefaultDuotone,
    "light": ArrowRotateLeft30IconLightDuotone,
    "regular": ArrowRotateLeft30IconRegularDuotone,
    "thin": ArrowRotateLeft30IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateLeft30IconLightSharp,
    "regular": ArrowRotateLeft30IconRegularSharp,
    "solid": ArrowRotateLeft30IconSolidSharp,
    "thin": ArrowRotateLeft30IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateLeft30IconLightSharpDuotone,
    "regular": ArrowRotateLeft30IconRegularSharpDuotone,
    "solid": ArrowRotateLeft30IconSolidSharpDuotone,
    "thin": ArrowRotateLeft30IconThinSharpDuotone,
  },
};

export const ArrowRotateLeft30Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

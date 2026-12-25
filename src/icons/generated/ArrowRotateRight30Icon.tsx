import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateRight30IconLight as ArrowRotateRight30IconLightClassic, ArrowRotateRight30IconRegular as ArrowRotateRight30IconRegularClassic, ArrowRotateRight30IconSolid as ArrowRotateRight30IconSolidClassic, ArrowRotateRight30IconThin as ArrowRotateRight30IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateRight30IconDefault as ArrowRotateRight30IconDefaultDuotone, ArrowRotateRight30IconLight as ArrowRotateRight30IconLightDuotone, ArrowRotateRight30IconRegular as ArrowRotateRight30IconRegularDuotone, ArrowRotateRight30IconThin as ArrowRotateRight30IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateRight30IconLight as ArrowRotateRight30IconLightSharp, ArrowRotateRight30IconRegular as ArrowRotateRight30IconRegularSharp, ArrowRotateRight30IconSolid as ArrowRotateRight30IconSolidSharp, ArrowRotateRight30IconThin as ArrowRotateRight30IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateRight30IconLight as ArrowRotateRight30IconLightSharpDuotone, ArrowRotateRight30IconRegular as ArrowRotateRight30IconRegularSharpDuotone, ArrowRotateRight30IconSolid as ArrowRotateRight30IconSolidSharpDuotone, ArrowRotateRight30IconThin as ArrowRotateRight30IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateRight30IconLightClassic,
    "regular": ArrowRotateRight30IconRegularClassic,
    "solid": ArrowRotateRight30IconSolidClassic,
    "thin": ArrowRotateRight30IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateRight30IconDefaultDuotone,
    "light": ArrowRotateRight30IconLightDuotone,
    "regular": ArrowRotateRight30IconRegularDuotone,
    "thin": ArrowRotateRight30IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateRight30IconLightSharp,
    "regular": ArrowRotateRight30IconRegularSharp,
    "solid": ArrowRotateRight30IconSolidSharp,
    "thin": ArrowRotateRight30IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateRight30IconLightSharpDuotone,
    "regular": ArrowRotateRight30IconRegularSharpDuotone,
    "solid": ArrowRotateRight30IconSolidSharpDuotone,
    "thin": ArrowRotateRight30IconThinSharpDuotone,
  },
};

export const ArrowRotateRight30Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

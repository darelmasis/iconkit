import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUp19IconLight as ArrowUp19IconLightClassic, ArrowUp19IconRegular as ArrowUp19IconRegularClassic, ArrowUp19IconSolid as ArrowUp19IconSolidClassic, ArrowUp19IconThin as ArrowUp19IconThinClassic } from "../static/classic/a.js";
import { ArrowUp19IconDefault as ArrowUp19IconDefaultDuotone, ArrowUp19IconLight as ArrowUp19IconLightDuotone, ArrowUp19IconRegular as ArrowUp19IconRegularDuotone, ArrowUp19IconThin as ArrowUp19IconThinDuotone } from "../static/duotone/a.js";
import { ArrowUp19IconLight as ArrowUp19IconLightSharp, ArrowUp19IconRegular as ArrowUp19IconRegularSharp, ArrowUp19IconSolid as ArrowUp19IconSolidSharp, ArrowUp19IconThin as ArrowUp19IconThinSharp } from "../static/sharp/a.js";
import { ArrowUp19IconLight as ArrowUp19IconLightSharpDuotone, ArrowUp19IconRegular as ArrowUp19IconRegularSharpDuotone, ArrowUp19IconSolid as ArrowUp19IconSolidSharpDuotone, ArrowUp19IconThin as ArrowUp19IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUp19IconLightClassic,
    "regular": ArrowUp19IconRegularClassic,
    "solid": ArrowUp19IconSolidClassic,
    "thin": ArrowUp19IconThinClassic,
  },
  "duotone": {
    "default": ArrowUp19IconDefaultDuotone,
    "light": ArrowUp19IconLightDuotone,
    "regular": ArrowUp19IconRegularDuotone,
    "thin": ArrowUp19IconThinDuotone,
  },
  "sharp": {
    "light": ArrowUp19IconLightSharp,
    "regular": ArrowUp19IconRegularSharp,
    "solid": ArrowUp19IconSolidSharp,
    "thin": ArrowUp19IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUp19IconLightSharpDuotone,
    "regular": ArrowUp19IconRegularSharpDuotone,
    "solid": ArrowUp19IconSolidSharpDuotone,
    "thin": ArrowUp19IconThinSharpDuotone,
  },
};

export const ArrowUp19Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDown19IconLight as ArrowDown19IconLightClassic, ArrowDown19IconRegular as ArrowDown19IconRegularClassic, ArrowDown19IconSolid as ArrowDown19IconSolidClassic, ArrowDown19IconThin as ArrowDown19IconThinClassic } from "../static/classic/a.js";
import { ArrowDown19IconDefault as ArrowDown19IconDefaultDuotone, ArrowDown19IconLight as ArrowDown19IconLightDuotone, ArrowDown19IconRegular as ArrowDown19IconRegularDuotone, ArrowDown19IconThin as ArrowDown19IconThinDuotone } from "../static/duotone/a.js";
import { ArrowDown19IconLight as ArrowDown19IconLightSharp, ArrowDown19IconRegular as ArrowDown19IconRegularSharp, ArrowDown19IconSolid as ArrowDown19IconSolidSharp, ArrowDown19IconThin as ArrowDown19IconThinSharp } from "../static/sharp/a.js";
import { ArrowDown19IconLight as ArrowDown19IconLightSharpDuotone, ArrowDown19IconRegular as ArrowDown19IconRegularSharpDuotone, ArrowDown19IconSolid as ArrowDown19IconSolidSharpDuotone, ArrowDown19IconThin as ArrowDown19IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDown19IconLightClassic,
    "regular": ArrowDown19IconRegularClassic,
    "solid": ArrowDown19IconSolidClassic,
    "thin": ArrowDown19IconThinClassic,
  },
  "duotone": {
    "default": ArrowDown19IconDefaultDuotone,
    "light": ArrowDown19IconLightDuotone,
    "regular": ArrowDown19IconRegularDuotone,
    "thin": ArrowDown19IconThinDuotone,
  },
  "sharp": {
    "light": ArrowDown19IconLightSharp,
    "regular": ArrowDown19IconRegularSharp,
    "solid": ArrowDown19IconSolidSharp,
    "thin": ArrowDown19IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDown19IconLightSharpDuotone,
    "regular": ArrowDown19IconRegularSharpDuotone,
    "solid": ArrowDown19IconSolidSharpDuotone,
    "thin": ArrowDown19IconThinSharpDuotone,
  },
};

export const ArrowDown19Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

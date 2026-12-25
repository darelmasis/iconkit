import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle5IconLight as Circle5IconLightClassic, Circle5IconRegular as Circle5IconRegularClassic, Circle5IconSolid as Circle5IconSolidClassic, Circle5IconThin as Circle5IconThinClassic } from "../static/classic/c.js";
import { Circle5IconDefault as Circle5IconDefaultDuotone, Circle5IconLight as Circle5IconLightDuotone, Circle5IconRegular as Circle5IconRegularDuotone, Circle5IconThin as Circle5IconThinDuotone } from "../static/duotone/c.js";
import { Circle5IconLight as Circle5IconLightSharp, Circle5IconRegular as Circle5IconRegularSharp, Circle5IconSolid as Circle5IconSolidSharp, Circle5IconThin as Circle5IconThinSharp } from "../static/sharp/c.js";
import { Circle5IconLight as Circle5IconLightSharpDuotone, Circle5IconRegular as Circle5IconRegularSharpDuotone, Circle5IconSolid as Circle5IconSolidSharpDuotone, Circle5IconThin as Circle5IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle5IconLightClassic,
    "regular": Circle5IconRegularClassic,
    "solid": Circle5IconSolidClassic,
    "thin": Circle5IconThinClassic,
  },
  "duotone": {
    "default": Circle5IconDefaultDuotone,
    "light": Circle5IconLightDuotone,
    "regular": Circle5IconRegularDuotone,
    "thin": Circle5IconThinDuotone,
  },
  "sharp": {
    "light": Circle5IconLightSharp,
    "regular": Circle5IconRegularSharp,
    "solid": Circle5IconSolidSharp,
    "thin": Circle5IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle5IconLightSharpDuotone,
    "regular": Circle5IconRegularSharpDuotone,
    "solid": Circle5IconSolidSharpDuotone,
    "thin": Circle5IconThinSharpDuotone,
  },
};

export const Circle5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

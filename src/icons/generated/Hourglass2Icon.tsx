import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Hourglass2IconLight as Hourglass2IconLightClassic, Hourglass2IconRegular as Hourglass2IconRegularClassic, Hourglass2IconSolid as Hourglass2IconSolidClassic, Hourglass2IconThin as Hourglass2IconThinClassic } from "../static/classic/h.js";
import { Hourglass2IconDefault as Hourglass2IconDefaultDuotone, Hourglass2IconLight as Hourglass2IconLightDuotone, Hourglass2IconRegular as Hourglass2IconRegularDuotone, Hourglass2IconThin as Hourglass2IconThinDuotone } from "../static/duotone/h.js";
import { Hourglass2IconLight as Hourglass2IconLightSharp, Hourglass2IconRegular as Hourglass2IconRegularSharp, Hourglass2IconSolid as Hourglass2IconSolidSharp, Hourglass2IconThin as Hourglass2IconThinSharp } from "../static/sharp/h.js";
import { Hourglass2IconLight as Hourglass2IconLightSharpDuotone, Hourglass2IconRegular as Hourglass2IconRegularSharpDuotone, Hourglass2IconSolid as Hourglass2IconSolidSharpDuotone, Hourglass2IconThin as Hourglass2IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Hourglass2IconLightClassic,
    "regular": Hourglass2IconRegularClassic,
    "solid": Hourglass2IconSolidClassic,
    "thin": Hourglass2IconThinClassic,
  },
  "duotone": {
    "default": Hourglass2IconDefaultDuotone,
    "light": Hourglass2IconLightDuotone,
    "regular": Hourglass2IconRegularDuotone,
    "thin": Hourglass2IconThinDuotone,
  },
  "sharp": {
    "light": Hourglass2IconLightSharp,
    "regular": Hourglass2IconRegularSharp,
    "solid": Hourglass2IconSolidSharp,
    "thin": Hourglass2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Hourglass2IconLightSharpDuotone,
    "regular": Hourglass2IconRegularSharpDuotone,
    "solid": Hourglass2IconSolidSharpDuotone,
    "thin": Hourglass2IconThinSharpDuotone,
  },
};

export const Hourglass2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

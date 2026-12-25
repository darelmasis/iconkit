import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Hourglass3IconLight as Hourglass3IconLightClassic, Hourglass3IconRegular as Hourglass3IconRegularClassic, Hourglass3IconSolid as Hourglass3IconSolidClassic, Hourglass3IconThin as Hourglass3IconThinClassic } from "../static/classic/h.js";
import { Hourglass3IconDefault as Hourglass3IconDefaultDuotone, Hourglass3IconLight as Hourglass3IconLightDuotone, Hourglass3IconRegular as Hourglass3IconRegularDuotone, Hourglass3IconThin as Hourglass3IconThinDuotone } from "../static/duotone/h.js";
import { Hourglass3IconLight as Hourglass3IconLightSharp, Hourglass3IconRegular as Hourglass3IconRegularSharp, Hourglass3IconSolid as Hourglass3IconSolidSharp, Hourglass3IconThin as Hourglass3IconThinSharp } from "../static/sharp/h.js";
import { Hourglass3IconLight as Hourglass3IconLightSharpDuotone, Hourglass3IconRegular as Hourglass3IconRegularSharpDuotone, Hourglass3IconSolid as Hourglass3IconSolidSharpDuotone, Hourglass3IconThin as Hourglass3IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Hourglass3IconLightClassic,
    "regular": Hourglass3IconRegularClassic,
    "solid": Hourglass3IconSolidClassic,
    "thin": Hourglass3IconThinClassic,
  },
  "duotone": {
    "default": Hourglass3IconDefaultDuotone,
    "light": Hourglass3IconLightDuotone,
    "regular": Hourglass3IconRegularDuotone,
    "thin": Hourglass3IconThinDuotone,
  },
  "sharp": {
    "light": Hourglass3IconLightSharp,
    "regular": Hourglass3IconRegularSharp,
    "solid": Hourglass3IconSolidSharp,
    "thin": Hourglass3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Hourglass3IconLightSharpDuotone,
    "regular": Hourglass3IconRegularSharpDuotone,
    "solid": Hourglass3IconSolidSharpDuotone,
    "thin": Hourglass3IconThinSharpDuotone,
  },
};

export const Hourglass3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

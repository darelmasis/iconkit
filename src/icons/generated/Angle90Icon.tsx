import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Angle90IconLight as Angle90IconLightClassic, Angle90IconRegular as Angle90IconRegularClassic, Angle90IconSolid as Angle90IconSolidClassic, Angle90IconThin as Angle90IconThinClassic } from "../static/classic/a.js";
import { Angle90IconDefault as Angle90IconDefaultDuotone, Angle90IconLight as Angle90IconLightDuotone, Angle90IconRegular as Angle90IconRegularDuotone, Angle90IconThin as Angle90IconThinDuotone } from "../static/duotone/a.js";
import { Angle90IconLight as Angle90IconLightSharp, Angle90IconRegular as Angle90IconRegularSharp, Angle90IconSolid as Angle90IconSolidSharp, Angle90IconThin as Angle90IconThinSharp } from "../static/sharp/a.js";
import { Angle90IconLight as Angle90IconLightSharpDuotone, Angle90IconRegular as Angle90IconRegularSharpDuotone, Angle90IconSolid as Angle90IconSolidSharpDuotone, Angle90IconThin as Angle90IconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Angle90IconLightClassic,
    "regular": Angle90IconRegularClassic,
    "solid": Angle90IconSolidClassic,
    "thin": Angle90IconThinClassic,
  },
  "duotone": {
    "default": Angle90IconDefaultDuotone,
    "light": Angle90IconLightDuotone,
    "regular": Angle90IconRegularDuotone,
    "thin": Angle90IconThinDuotone,
  },
  "sharp": {
    "light": Angle90IconLightSharp,
    "regular": Angle90IconRegularSharp,
    "solid": Angle90IconSolidSharp,
    "thin": Angle90IconThinSharp,
  },
  "sharp-duotone": {
    "light": Angle90IconLightSharpDuotone,
    "regular": Angle90IconRegularSharpDuotone,
    "solid": Angle90IconSolidSharpDuotone,
    "thin": Angle90IconThinSharpDuotone,
  },
};

export const Angle90Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

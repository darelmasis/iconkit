import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter3IconLight as Transporter3IconLightClassic, Transporter3IconRegular as Transporter3IconRegularClassic, Transporter3IconSolid as Transporter3IconSolidClassic, Transporter3IconThin as Transporter3IconThinClassic } from "../static/classic/t.js";
import { Transporter3IconDefault as Transporter3IconDefaultDuotone, Transporter3IconLight as Transporter3IconLightDuotone, Transporter3IconRegular as Transporter3IconRegularDuotone, Transporter3IconThin as Transporter3IconThinDuotone } from "../static/duotone/t.js";
import { Transporter3IconLight as Transporter3IconLightSharp, Transporter3IconRegular as Transporter3IconRegularSharp, Transporter3IconSolid as Transporter3IconSolidSharp, Transporter3IconThin as Transporter3IconThinSharp } from "../static/sharp/t.js";
import { Transporter3IconLight as Transporter3IconLightSharpDuotone, Transporter3IconRegular as Transporter3IconRegularSharpDuotone, Transporter3IconSolid as Transporter3IconSolidSharpDuotone, Transporter3IconThin as Transporter3IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter3IconLightClassic,
    "regular": Transporter3IconRegularClassic,
    "solid": Transporter3IconSolidClassic,
    "thin": Transporter3IconThinClassic,
  },
  "duotone": {
    "default": Transporter3IconDefaultDuotone,
    "light": Transporter3IconLightDuotone,
    "regular": Transporter3IconRegularDuotone,
    "thin": Transporter3IconThinDuotone,
  },
  "sharp": {
    "light": Transporter3IconLightSharp,
    "regular": Transporter3IconRegularSharp,
    "solid": Transporter3IconSolidSharp,
    "thin": Transporter3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter3IconLightSharpDuotone,
    "regular": Transporter3IconRegularSharpDuotone,
    "solid": Transporter3IconSolidSharpDuotone,
    "thin": Transporter3IconThinSharpDuotone,
  },
};

export const Transporter3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

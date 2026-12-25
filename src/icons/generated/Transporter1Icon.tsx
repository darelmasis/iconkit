import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter1IconLight as Transporter1IconLightClassic, Transporter1IconRegular as Transporter1IconRegularClassic, Transporter1IconSolid as Transporter1IconSolidClassic, Transporter1IconThin as Transporter1IconThinClassic } from "../static/classic/t.js";
import { Transporter1IconDefault as Transporter1IconDefaultDuotone, Transporter1IconLight as Transporter1IconLightDuotone, Transporter1IconRegular as Transporter1IconRegularDuotone, Transporter1IconThin as Transporter1IconThinDuotone } from "../static/duotone/t.js";
import { Transporter1IconLight as Transporter1IconLightSharp, Transporter1IconRegular as Transporter1IconRegularSharp, Transporter1IconSolid as Transporter1IconSolidSharp, Transporter1IconThin as Transporter1IconThinSharp } from "../static/sharp/t.js";
import { Transporter1IconLight as Transporter1IconLightSharpDuotone, Transporter1IconRegular as Transporter1IconRegularSharpDuotone, Transporter1IconSolid as Transporter1IconSolidSharpDuotone, Transporter1IconThin as Transporter1IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter1IconLightClassic,
    "regular": Transporter1IconRegularClassic,
    "solid": Transporter1IconSolidClassic,
    "thin": Transporter1IconThinClassic,
  },
  "duotone": {
    "default": Transporter1IconDefaultDuotone,
    "light": Transporter1IconLightDuotone,
    "regular": Transporter1IconRegularDuotone,
    "thin": Transporter1IconThinDuotone,
  },
  "sharp": {
    "light": Transporter1IconLightSharp,
    "regular": Transporter1IconRegularSharp,
    "solid": Transporter1IconSolidSharp,
    "thin": Transporter1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter1IconLightSharpDuotone,
    "regular": Transporter1IconRegularSharpDuotone,
    "solid": Transporter1IconSolidSharpDuotone,
    "thin": Transporter1IconThinSharpDuotone,
  },
};

export const Transporter1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

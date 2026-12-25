import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H1IconLight as H1IconLightClassic, H1IconRegular as H1IconRegularClassic, H1IconSolid as H1IconSolidClassic, H1IconThin as H1IconThinClassic } from "../static/classic/h.js";
import { H1IconDefault as H1IconDefaultDuotone, H1IconLight as H1IconLightDuotone, H1IconRegular as H1IconRegularDuotone, H1IconThin as H1IconThinDuotone } from "../static/duotone/h.js";
import { H1IconLight as H1IconLightSharp, H1IconRegular as H1IconRegularSharp, H1IconSolid as H1IconSolidSharp, H1IconThin as H1IconThinSharp } from "../static/sharp/h.js";
import { H1IconLight as H1IconLightSharpDuotone, H1IconRegular as H1IconRegularSharpDuotone, H1IconSolid as H1IconSolidSharpDuotone, H1IconThin as H1IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H1IconLightClassic,
    "regular": H1IconRegularClassic,
    "solid": H1IconSolidClassic,
    "thin": H1IconThinClassic,
  },
  "duotone": {
    "default": H1IconDefaultDuotone,
    "light": H1IconLightDuotone,
    "regular": H1IconRegularDuotone,
    "thin": H1IconThinDuotone,
  },
  "sharp": {
    "light": H1IconLightSharp,
    "regular": H1IconRegularSharp,
    "solid": H1IconSolidSharp,
    "thin": H1IconThinSharp,
  },
  "sharp-duotone": {
    "light": H1IconLightSharpDuotone,
    "regular": H1IconRegularSharpDuotone,
    "solid": H1IconSolidSharpDuotone,
    "thin": H1IconThinSharpDuotone,
  },
};

export const H1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

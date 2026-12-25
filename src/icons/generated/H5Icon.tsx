import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H5IconLight as H5IconLightClassic, H5IconRegular as H5IconRegularClassic, H5IconSolid as H5IconSolidClassic, H5IconThin as H5IconThinClassic } from "../static/classic/h.js";
import { H5IconDefault as H5IconDefaultDuotone, H5IconLight as H5IconLightDuotone, H5IconRegular as H5IconRegularDuotone, H5IconThin as H5IconThinDuotone } from "../static/duotone/h.js";
import { H5IconLight as H5IconLightSharp, H5IconRegular as H5IconRegularSharp, H5IconSolid as H5IconSolidSharp, H5IconThin as H5IconThinSharp } from "../static/sharp/h.js";
import { H5IconLight as H5IconLightSharpDuotone, H5IconRegular as H5IconRegularSharpDuotone, H5IconSolid as H5IconSolidSharpDuotone, H5IconThin as H5IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H5IconLightClassic,
    "regular": H5IconRegularClassic,
    "solid": H5IconSolidClassic,
    "thin": H5IconThinClassic,
  },
  "duotone": {
    "default": H5IconDefaultDuotone,
    "light": H5IconLightDuotone,
    "regular": H5IconRegularDuotone,
    "thin": H5IconThinDuotone,
  },
  "sharp": {
    "light": H5IconLightSharp,
    "regular": H5IconRegularSharp,
    "solid": H5IconSolidSharp,
    "thin": H5IconThinSharp,
  },
  "sharp-duotone": {
    "light": H5IconLightSharpDuotone,
    "regular": H5IconRegularSharpDuotone,
    "solid": H5IconSolidSharpDuotone,
    "thin": H5IconThinSharpDuotone,
  },
};

export const H5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

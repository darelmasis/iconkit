import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LighthouseIconLight as LighthouseIconLightClassic, LighthouseIconRegular as LighthouseIconRegularClassic, LighthouseIconSolid as LighthouseIconSolidClassic, LighthouseIconThin as LighthouseIconThinClassic } from "../static/classic/l.js";
import { LighthouseIconDefault as LighthouseIconDefaultDuotone, LighthouseIconLight as LighthouseIconLightDuotone, LighthouseIconRegular as LighthouseIconRegularDuotone, LighthouseIconThin as LighthouseIconThinDuotone } from "../static/duotone/l.js";
import { LighthouseIconLight as LighthouseIconLightSharp, LighthouseIconRegular as LighthouseIconRegularSharp, LighthouseIconSolid as LighthouseIconSolidSharp, LighthouseIconThin as LighthouseIconThinSharp } from "../static/sharp/l.js";
import { LighthouseIconLight as LighthouseIconLightSharpDuotone, LighthouseIconRegular as LighthouseIconRegularSharpDuotone, LighthouseIconSolid as LighthouseIconSolidSharpDuotone, LighthouseIconThin as LighthouseIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LighthouseIconLightClassic,
    "regular": LighthouseIconRegularClassic,
    "solid": LighthouseIconSolidClassic,
    "thin": LighthouseIconThinClassic,
  },
  "duotone": {
    "default": LighthouseIconDefaultDuotone,
    "light": LighthouseIconLightDuotone,
    "regular": LighthouseIconRegularDuotone,
    "thin": LighthouseIconThinDuotone,
  },
  "sharp": {
    "light": LighthouseIconLightSharp,
    "regular": LighthouseIconRegularSharp,
    "solid": LighthouseIconSolidSharp,
    "thin": LighthouseIconThinSharp,
  },
  "sharp-duotone": {
    "light": LighthouseIconLightSharpDuotone,
    "regular": LighthouseIconRegularSharpDuotone,
    "solid": LighthouseIconSolidSharpDuotone,
    "thin": LighthouseIconThinSharpDuotone,
  },
};

export const LighthouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OpenCaptioningIconLight as OpenCaptioningIconLightClassic, OpenCaptioningIconRegular as OpenCaptioningIconRegularClassic, OpenCaptioningIconSolid as OpenCaptioningIconSolidClassic, OpenCaptioningIconThin as OpenCaptioningIconThinClassic } from "../static/classic/o.js";
import { OpenCaptioningIconDefault as OpenCaptioningIconDefaultDuotone, OpenCaptioningIconLight as OpenCaptioningIconLightDuotone, OpenCaptioningIconRegular as OpenCaptioningIconRegularDuotone, OpenCaptioningIconThin as OpenCaptioningIconThinDuotone } from "../static/duotone/o.js";
import { OpenCaptioningIconLight as OpenCaptioningIconLightSharp, OpenCaptioningIconRegular as OpenCaptioningIconRegularSharp, OpenCaptioningIconSolid as OpenCaptioningIconSolidSharp, OpenCaptioningIconThin as OpenCaptioningIconThinSharp } from "../static/sharp/o.js";
import { OpenCaptioningIconLight as OpenCaptioningIconLightSharpDuotone, OpenCaptioningIconRegular as OpenCaptioningIconRegularSharpDuotone, OpenCaptioningIconSolid as OpenCaptioningIconSolidSharpDuotone, OpenCaptioningIconThin as OpenCaptioningIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OpenCaptioningIconLightClassic,
    "regular": OpenCaptioningIconRegularClassic,
    "solid": OpenCaptioningIconSolidClassic,
    "thin": OpenCaptioningIconThinClassic,
  },
  "duotone": {
    "default": OpenCaptioningIconDefaultDuotone,
    "light": OpenCaptioningIconLightDuotone,
    "regular": OpenCaptioningIconRegularDuotone,
    "thin": OpenCaptioningIconThinDuotone,
  },
  "sharp": {
    "light": OpenCaptioningIconLightSharp,
    "regular": OpenCaptioningIconRegularSharp,
    "solid": OpenCaptioningIconSolidSharp,
    "thin": OpenCaptioningIconThinSharp,
  },
  "sharp-duotone": {
    "light": OpenCaptioningIconLightSharpDuotone,
    "regular": OpenCaptioningIconRegularSharpDuotone,
    "solid": OpenCaptioningIconSolidSharpDuotone,
    "thin": OpenCaptioningIconThinSharpDuotone,
  },
};

export const OpenCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

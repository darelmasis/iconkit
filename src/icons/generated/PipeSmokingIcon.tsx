import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeSmokingIconLight as PipeSmokingIconLightClassic, PipeSmokingIconRegular as PipeSmokingIconRegularClassic, PipeSmokingIconSolid as PipeSmokingIconSolidClassic, PipeSmokingIconThin as PipeSmokingIconThinClassic } from "../static/classic/p.js";
import { PipeSmokingIconDefault as PipeSmokingIconDefaultDuotone, PipeSmokingIconLight as PipeSmokingIconLightDuotone, PipeSmokingIconRegular as PipeSmokingIconRegularDuotone, PipeSmokingIconThin as PipeSmokingIconThinDuotone } from "../static/duotone/p.js";
import { PipeSmokingIconLight as PipeSmokingIconLightSharp, PipeSmokingIconRegular as PipeSmokingIconRegularSharp, PipeSmokingIconSolid as PipeSmokingIconSolidSharp, PipeSmokingIconThin as PipeSmokingIconThinSharp } from "../static/sharp/p.js";
import { PipeSmokingIconLight as PipeSmokingIconLightSharpDuotone, PipeSmokingIconRegular as PipeSmokingIconRegularSharpDuotone, PipeSmokingIconSolid as PipeSmokingIconSolidSharpDuotone, PipeSmokingIconThin as PipeSmokingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeSmokingIconLightClassic,
    "regular": PipeSmokingIconRegularClassic,
    "solid": PipeSmokingIconSolidClassic,
    "thin": PipeSmokingIconThinClassic,
  },
  "duotone": {
    "default": PipeSmokingIconDefaultDuotone,
    "light": PipeSmokingIconLightDuotone,
    "regular": PipeSmokingIconRegularDuotone,
    "thin": PipeSmokingIconThinDuotone,
  },
  "sharp": {
    "light": PipeSmokingIconLightSharp,
    "regular": PipeSmokingIconRegularSharp,
    "solid": PipeSmokingIconSolidSharp,
    "thin": PipeSmokingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeSmokingIconLightSharpDuotone,
    "regular": PipeSmokingIconRegularSharpDuotone,
    "solid": PipeSmokingIconSolidSharpDuotone,
    "thin": PipeSmokingIconThinSharpDuotone,
  },
};

export const PipeSmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

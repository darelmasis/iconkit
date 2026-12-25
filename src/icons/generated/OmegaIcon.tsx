import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OmegaIconLight as OmegaIconLightClassic, OmegaIconRegular as OmegaIconRegularClassic, OmegaIconSolid as OmegaIconSolidClassic, OmegaIconThin as OmegaIconThinClassic } from "../static/classic/o.js";
import { OmegaIconLight as OmegaIconLightDuotone, OmegaIconRegular as OmegaIconRegularDuotone, OmegaIconThin as OmegaIconThinDuotone } from "../static/duotone/o.js";
import { OmegaIconLight as OmegaIconLightSharp, OmegaIconRegular as OmegaIconRegularSharp, OmegaIconSolid as OmegaIconSolidSharp, OmegaIconThin as OmegaIconThinSharp } from "../static/sharp/o.js";
import { OmegaIconLight as OmegaIconLightSharpDuotone, OmegaIconRegular as OmegaIconRegularSharpDuotone, OmegaIconThin as OmegaIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OmegaIconLightClassic,
    "regular": OmegaIconRegularClassic,
    "solid": OmegaIconSolidClassic,
    "thin": OmegaIconThinClassic,
  },
  "duotone": {
    "light": OmegaIconLightDuotone,
    "regular": OmegaIconRegularDuotone,
    "thin": OmegaIconThinDuotone,
  },
  "sharp": {
    "light": OmegaIconLightSharp,
    "regular": OmegaIconRegularSharp,
    "solid": OmegaIconSolidSharp,
    "thin": OmegaIconThinSharp,
  },
  "sharp-duotone": {
    "light": OmegaIconLightSharpDuotone,
    "regular": OmegaIconRegularSharpDuotone,
    "thin": OmegaIconThinSharpDuotone,
  },
};

export const OmegaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

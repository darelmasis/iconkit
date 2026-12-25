import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExternalLinkSquareAltIconLight as ExternalLinkSquareAltIconLightClassic, ExternalLinkSquareAltIconRegular as ExternalLinkSquareAltIconRegularClassic, ExternalLinkSquareAltIconSolid as ExternalLinkSquareAltIconSolidClassic, ExternalLinkSquareAltIconThin as ExternalLinkSquareAltIconThinClassic } from "../static/classic/e.js";
import { ExternalLinkSquareAltIconDefault as ExternalLinkSquareAltIconDefaultDuotone, ExternalLinkSquareAltIconLight as ExternalLinkSquareAltIconLightDuotone, ExternalLinkSquareAltIconRegular as ExternalLinkSquareAltIconRegularDuotone, ExternalLinkSquareAltIconThin as ExternalLinkSquareAltIconThinDuotone } from "../static/duotone/e.js";
import { ExternalLinkSquareAltIconLight as ExternalLinkSquareAltIconLightSharp, ExternalLinkSquareAltIconRegular as ExternalLinkSquareAltIconRegularSharp, ExternalLinkSquareAltIconSolid as ExternalLinkSquareAltIconSolidSharp, ExternalLinkSquareAltIconThin as ExternalLinkSquareAltIconThinSharp } from "../static/sharp/e.js";
import { ExternalLinkSquareAltIconLight as ExternalLinkSquareAltIconLightSharpDuotone, ExternalLinkSquareAltIconRegular as ExternalLinkSquareAltIconRegularSharpDuotone, ExternalLinkSquareAltIconSolid as ExternalLinkSquareAltIconSolidSharpDuotone, ExternalLinkSquareAltIconThin as ExternalLinkSquareAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExternalLinkSquareAltIconLightClassic,
    "regular": ExternalLinkSquareAltIconRegularClassic,
    "solid": ExternalLinkSquareAltIconSolidClassic,
    "thin": ExternalLinkSquareAltIconThinClassic,
  },
  "duotone": {
    "default": ExternalLinkSquareAltIconDefaultDuotone,
    "light": ExternalLinkSquareAltIconLightDuotone,
    "regular": ExternalLinkSquareAltIconRegularDuotone,
    "thin": ExternalLinkSquareAltIconThinDuotone,
  },
  "sharp": {
    "light": ExternalLinkSquareAltIconLightSharp,
    "regular": ExternalLinkSquareAltIconRegularSharp,
    "solid": ExternalLinkSquareAltIconSolidSharp,
    "thin": ExternalLinkSquareAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExternalLinkSquareAltIconLightSharpDuotone,
    "regular": ExternalLinkSquareAltIconRegularSharpDuotone,
    "solid": ExternalLinkSquareAltIconSolidSharpDuotone,
    "thin": ExternalLinkSquareAltIconThinSharpDuotone,
  },
};

export const ExternalLinkSquareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

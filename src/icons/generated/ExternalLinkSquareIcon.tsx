import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExternalLinkSquareIconLight as ExternalLinkSquareIconLightClassic, ExternalLinkSquareIconRegular as ExternalLinkSquareIconRegularClassic, ExternalLinkSquareIconSolid as ExternalLinkSquareIconSolidClassic, ExternalLinkSquareIconThin as ExternalLinkSquareIconThinClassic } from "../static/classic/e.js";
import { ExternalLinkSquareIconDefault as ExternalLinkSquareIconDefaultDuotone, ExternalLinkSquareIconLight as ExternalLinkSquareIconLightDuotone, ExternalLinkSquareIconRegular as ExternalLinkSquareIconRegularDuotone, ExternalLinkSquareIconThin as ExternalLinkSquareIconThinDuotone } from "../static/duotone/e.js";
import { ExternalLinkSquareIconLight as ExternalLinkSquareIconLightSharp, ExternalLinkSquareIconRegular as ExternalLinkSquareIconRegularSharp, ExternalLinkSquareIconSolid as ExternalLinkSquareIconSolidSharp, ExternalLinkSquareIconThin as ExternalLinkSquareIconThinSharp } from "../static/sharp/e.js";
import { ExternalLinkSquareIconLight as ExternalLinkSquareIconLightSharpDuotone, ExternalLinkSquareIconRegular as ExternalLinkSquareIconRegularSharpDuotone, ExternalLinkSquareIconSolid as ExternalLinkSquareIconSolidSharpDuotone, ExternalLinkSquareIconThin as ExternalLinkSquareIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExternalLinkSquareIconLightClassic,
    "regular": ExternalLinkSquareIconRegularClassic,
    "solid": ExternalLinkSquareIconSolidClassic,
    "thin": ExternalLinkSquareIconThinClassic,
  },
  "duotone": {
    "default": ExternalLinkSquareIconDefaultDuotone,
    "light": ExternalLinkSquareIconLightDuotone,
    "regular": ExternalLinkSquareIconRegularDuotone,
    "thin": ExternalLinkSquareIconThinDuotone,
  },
  "sharp": {
    "light": ExternalLinkSquareIconLightSharp,
    "regular": ExternalLinkSquareIconRegularSharp,
    "solid": ExternalLinkSquareIconSolidSharp,
    "thin": ExternalLinkSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExternalLinkSquareIconLightSharpDuotone,
    "regular": ExternalLinkSquareIconRegularSharpDuotone,
    "solid": ExternalLinkSquareIconSolidSharpDuotone,
    "thin": ExternalLinkSquareIconThinSharpDuotone,
  },
};

export const ExternalLinkSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

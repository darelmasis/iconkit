import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandshakeIconLight as HandshakeIconLightClassic, HandshakeIconRegular as HandshakeIconRegularClassic, HandshakeIconSolid as HandshakeIconSolidClassic, HandshakeIconThin as HandshakeIconThinClassic } from "../static/classic/h.js";
import { HandshakeIconDefault as HandshakeIconDefaultDuotone, HandshakeIconLight as HandshakeIconLightDuotone, HandshakeIconRegular as HandshakeIconRegularDuotone, HandshakeIconThin as HandshakeIconThinDuotone } from "../static/duotone/h.js";
import { HandshakeIconLight as HandshakeIconLightSharp, HandshakeIconRegular as HandshakeIconRegularSharp, HandshakeIconSolid as HandshakeIconSolidSharp, HandshakeIconThin as HandshakeIconThinSharp } from "../static/sharp/h.js";
import { HandshakeIconLight as HandshakeIconLightSharpDuotone, HandshakeIconRegular as HandshakeIconRegularSharpDuotone, HandshakeIconSolid as HandshakeIconSolidSharpDuotone, HandshakeIconThin as HandshakeIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandshakeIconLightClassic,
    "regular": HandshakeIconRegularClassic,
    "solid": HandshakeIconSolidClassic,
    "thin": HandshakeIconThinClassic,
  },
  "duotone": {
    "default": HandshakeIconDefaultDuotone,
    "light": HandshakeIconLightDuotone,
    "regular": HandshakeIconRegularDuotone,
    "thin": HandshakeIconThinDuotone,
  },
  "sharp": {
    "light": HandshakeIconLightSharp,
    "regular": HandshakeIconRegularSharp,
    "solid": HandshakeIconSolidSharp,
    "thin": HandshakeIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandshakeIconLightSharpDuotone,
    "regular": HandshakeIconRegularSharpDuotone,
    "solid": HandshakeIconSolidSharpDuotone,
    "thin": HandshakeIconThinSharpDuotone,
  },
};

export const HandshakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

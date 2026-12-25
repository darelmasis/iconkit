import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassMartiniIconLight as GlassMartiniIconLightClassic, GlassMartiniIconRegular as GlassMartiniIconRegularClassic, GlassMartiniIconSolid as GlassMartiniIconSolidClassic, GlassMartiniIconThin as GlassMartiniIconThinClassic } from "../static/classic/g.js";
import { GlassMartiniIconLight as GlassMartiniIconLightDuotone, GlassMartiniIconRegular as GlassMartiniIconRegularDuotone, GlassMartiniIconThin as GlassMartiniIconThinDuotone } from "../static/duotone/g.js";
import { GlassMartiniIconLight as GlassMartiniIconLightSharp, GlassMartiniIconRegular as GlassMartiniIconRegularSharp, GlassMartiniIconSolid as GlassMartiniIconSolidSharp, GlassMartiniIconThin as GlassMartiniIconThinSharp } from "../static/sharp/g.js";
import { GlassMartiniIconLight as GlassMartiniIconLightSharpDuotone, GlassMartiniIconRegular as GlassMartiniIconRegularSharpDuotone, GlassMartiniIconThin as GlassMartiniIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassMartiniIconLightClassic,
    "regular": GlassMartiniIconRegularClassic,
    "solid": GlassMartiniIconSolidClassic,
    "thin": GlassMartiniIconThinClassic,
  },
  "duotone": {
    "light": GlassMartiniIconLightDuotone,
    "regular": GlassMartiniIconRegularDuotone,
    "thin": GlassMartiniIconThinDuotone,
  },
  "sharp": {
    "light": GlassMartiniIconLightSharp,
    "regular": GlassMartiniIconRegularSharp,
    "solid": GlassMartiniIconSolidSharp,
    "thin": GlassMartiniIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassMartiniIconLightSharpDuotone,
    "regular": GlassMartiniIconRegularSharpDuotone,
    "thin": GlassMartiniIconThinSharpDuotone,
  },
};

export const GlassMartiniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

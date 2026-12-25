import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaleIconLight as MaleIconLightClassic, MaleIconRegular as MaleIconRegularClassic, MaleIconSolid as MaleIconSolidClassic, MaleIconThin as MaleIconThinClassic } from "../static/classic/m.js";
import { MaleIconDefault as MaleIconDefaultDuotone, MaleIconLight as MaleIconLightDuotone, MaleIconRegular as MaleIconRegularDuotone, MaleIconThin as MaleIconThinDuotone } from "../static/duotone/m.js";
import { MaleIconLight as MaleIconLightSharp, MaleIconRegular as MaleIconRegularSharp, MaleIconSolid as MaleIconSolidSharp, MaleIconThin as MaleIconThinSharp } from "../static/sharp/m.js";
import { MaleIconLight as MaleIconLightSharpDuotone, MaleIconRegular as MaleIconRegularSharpDuotone, MaleIconSolid as MaleIconSolidSharpDuotone, MaleIconThin as MaleIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaleIconLightClassic,
    "regular": MaleIconRegularClassic,
    "solid": MaleIconSolidClassic,
    "thin": MaleIconThinClassic,
  },
  "duotone": {
    "default": MaleIconDefaultDuotone,
    "light": MaleIconLightDuotone,
    "regular": MaleIconRegularDuotone,
    "thin": MaleIconThinDuotone,
  },
  "sharp": {
    "light": MaleIconLightSharp,
    "regular": MaleIconRegularSharp,
    "solid": MaleIconSolidSharp,
    "thin": MaleIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaleIconLightSharpDuotone,
    "regular": MaleIconRegularSharpDuotone,
    "solid": MaleIconSolidSharpDuotone,
    "thin": MaleIconThinSharpDuotone,
  },
};

export const MaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

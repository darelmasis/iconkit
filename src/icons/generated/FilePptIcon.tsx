import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePptIconLight as FilePptIconLightClassic, FilePptIconRegular as FilePptIconRegularClassic, FilePptIconSolid as FilePptIconSolidClassic, FilePptIconThin as FilePptIconThinClassic } from "../static/classic/f.js";
import { FilePptIconDefault as FilePptIconDefaultDuotone, FilePptIconLight as FilePptIconLightDuotone, FilePptIconRegular as FilePptIconRegularDuotone, FilePptIconThin as FilePptIconThinDuotone } from "../static/duotone/f.js";
import { FilePptIconLight as FilePptIconLightSharp, FilePptIconRegular as FilePptIconRegularSharp, FilePptIconSolid as FilePptIconSolidSharp, FilePptIconThin as FilePptIconThinSharp } from "../static/sharp/f.js";
import { FilePptIconLight as FilePptIconLightSharpDuotone, FilePptIconRegular as FilePptIconRegularSharpDuotone, FilePptIconSolid as FilePptIconSolidSharpDuotone, FilePptIconThin as FilePptIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePptIconLightClassic,
    "regular": FilePptIconRegularClassic,
    "solid": FilePptIconSolidClassic,
    "thin": FilePptIconThinClassic,
  },
  "duotone": {
    "default": FilePptIconDefaultDuotone,
    "light": FilePptIconLightDuotone,
    "regular": FilePptIconRegularDuotone,
    "thin": FilePptIconThinDuotone,
  },
  "sharp": {
    "light": FilePptIconLightSharp,
    "regular": FilePptIconRegularSharp,
    "solid": FilePptIconSolidSharp,
    "thin": FilePptIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePptIconLightSharpDuotone,
    "regular": FilePptIconRegularSharpDuotone,
    "solid": FilePptIconSolidSharpDuotone,
    "thin": FilePptIconThinSharpDuotone,
  },
};

export const FilePptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
